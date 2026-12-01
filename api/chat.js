import {
    createThinkTagStripper,
    extractDeltaFromSseLine,
    openProviderStream,
    validateMessages,
} from './_chatCore.js'

// Best-effort per-instance rate limit (Vercel serverless instances are ephemeral)
const WINDOW_MS = 60_000
const MAX_REQ_PER_WINDOW = 15
const rateBuckets = new Map()

function isRateLimited(ip) {
    const now = Date.now()
    const entry = rateBuckets.get(ip)
    if (!entry || now > entry.resetAt) {
        rateBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS })
        if (rateBuckets.size > 500) {
            for (const [k, v] of rateBuckets.entries()) {
                if (now > v.resetAt) rateBuckets.delete(k)
            }
        }
        return false
    }
    entry.count += 1
    return entry.count > MAX_REQ_PER_WINDOW
}

async function readJsonBody(req) {
    if (req.body && typeof req.body === 'object') return req.body
    if (typeof req.body === 'string') return JSON.parse(req.body)

    const chunks = []
    let total = 0
    for await (const chunk of req) {
        total += chunk.length
        if (total > 16_384) throw new Error('PAYLOAD_TOO_LARGE')
        chunks.push(chunk)
    }
    if (chunks.length === 0) return {}
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.statusCode = 405
        res.setHeader('Allow', 'POST')
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Method not allowed.' }))
        return
    }

    const forwarded = req.headers['x-forwarded-for']
    const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : null) || req.socket?.remoteAddress || 'unknown'
    if (isRateLimited(ip)) {
        res.statusCode = 429
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Too many requests. Please wait a minute and try again.', code: 'RATE_LIMITED' }))
        return
    }

    let body
    try {
        body = await readJsonBody(req)
    } catch (err) {
        res.statusCode = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'Invalid JSON request body.' }))
        return
    }

    const validation = validateMessages(body)
    if (!validation.ok) {
        res.statusCode = validation.status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: validation.error }))
        return
    }

    const upstream = await openProviderStream({
        messages: validation.messages,
        env: process.env,
    })

    if (!upstream.ok) {
        res.statusCode = upstream.status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: upstream.error, code: upstream.code }))
        return
    }

    res.statusCode = 200
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')

    res.write(
        `data: ${JSON.stringify({
            meta: {
                status: 'ok',
            },
        })}\n\n`
    )

    const reader = upstream.response.body.getReader()
    const decoder = new TextDecoder()
    const thinkStripper = createThinkTagStripper()
    let buffer = ''
    let sentDone = false
    let emittedChars = 0

    const emitDelta = (rawDelta) => {
        const cleaned = thinkStripper.push(rawDelta)
        if (cleaned) {
            emittedChars += cleaned.length
            res.write(`data: ${JSON.stringify({ delta: cleaned })}\n\n`)
        }
    }

    try {
        while (true) {
            const { done, value } = await reader.read()
            if (done) break
            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split('\n')
            buffer = lines.pop() ?? ''

            for (const line of lines) {
                const parsed = extractDeltaFromSseLine(line)
                if (parsed.type === 'delta') {
                    emitDelta(parsed.delta)
                } else if (parsed.type === 'done' && !sentDone) {
                    const tail = thinkStripper.flush()
                    if (tail) {
                        emittedChars += tail.length
                        res.write(`data: ${JSON.stringify({ delta: tail })}\n\n`)
                    }
                    if (emittedChars === 0) {
                        res.write(
                            `data: ${JSON.stringify({ error: 'Upstream model returned an empty reply. Please try again or contact Adarsha directly.' })}\n\n`
                        )
                    }
                    sentDone = true
                    res.write('data: [DONE]\n\n')
                }
            }
        }
        if (buffer) {
            const parsed = extractDeltaFromSseLine(buffer)
            if (parsed.type === 'delta') {
                emitDelta(parsed.delta)
            }
        }
        if (!sentDone) {
            const tail = thinkStripper.flush()
            if (tail) {
                emittedChars += tail.length
                res.write(`data: ${JSON.stringify({ delta: tail })}\n\n`)
            }
            if (emittedChars === 0) {
                res.write(
                    `data: ${JSON.stringify({ error: 'Upstream model returned an empty reply. Please try again or contact Adarsha directly.' })}\n\n`
                )
            }
            res.write('data: [DONE]\n\n')
        }
    } finally {
        reader.releaseLock()
        res.end()
    }
}
