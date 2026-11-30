import { PORTFOLIO_SYSTEM_PROMPT } from './_portfolioContext.js'

const MAX_MESSAGES = 10
const MAX_INPUT_CHARS = 500
const PROVIDER_TIMEOUT_MS = 9000

export function validateMessages(body) {
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
        return { ok: false, status: 400, error: 'Request must include a non-empty messages array.' }
    }

    const sanitized = []
    for (const item of body.messages.slice(-MAX_MESSAGES)) {
        if (!item || (item.role !== 'user' && item.role !== 'assistant') || typeof item.content !== 'string') {
            return { ok: false, status: 400, error: 'Each message must have a valid role and string content.' }
        }
        const text = item.content.trim()
        if (!text) continue
        if (text.length > MAX_INPUT_CHARS) {
            return { ok: false, status: 400, error: `Message exceeds ${MAX_INPUT_CHARS} characters.` }
        }
        sanitized.push({ role: item.role, content: text })
    }

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        return { ok: false, status: 400, error: 'The final message must be a non-empty user question.' }
    }

    return { ok: true, messages: sanitized }
}

export function buildProviderChain(env = {}) {
    const chain = []
    if (env.GROQ_API_KEY) {
        chain.push({
            id: 'groq',
            url: 'https://api.groq.com/openai/v1/chat/completions',
            apiKey: env.GROQ_API_KEY,
            model: env.GROQ_MODEL || 'qwen/qwen3.8-27b',
            headers: {},
        })
    }
    if (env.OPENROUTER_API_KEY) {
        chain.push({
            id: 'openrouter',
            url: 'https://openrouter.ai/api/v1/chat/completions',
            apiKey: env.OPENROUTER_API_KEY,
            model: env.OPENROUTER_MODEL || 'openrouter/free',
            headers: {
                'HTTP-Referer': 'https://adarsha-kk-port.vercel.app',
                'X-Title': 'Adarsha K K Portfolio',
            },
        })
    }
    return chain
}

export async function openProviderStream({ messages, env = {}, fetchImpl = fetch, timeoutMs = PROVIDER_TIMEOUT_MS }) {
    const chain = buildProviderChain(env)
    if (chain.length === 0) {
        return {
            ok: false,
            status: 503,
            code: 'NO_API_KEYS',
            error: 'AI assistant is in standby mode until API keys are added. Contact Adarsha at adarshakk1234@gmail.com.',
        }
    }

    const payloadMessages = [{ role: 'system', content: PORTFOLIO_SYSTEM_PROMPT }, ...messages]
    let lastError = 'All upstream AI providers failed.'

    for (const provider of chain) {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), timeoutMs)
        try {
            const response = await fetchImpl(provider.url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${provider.apiKey}`,
                    ...provider.headers,
                },
                body: JSON.stringify({
                    model: provider.model,
                    messages: payloadMessages,
                    stream: true,
                    temperature: 0.3,
                    max_tokens: 450,
                }),
                signal: controller.signal,
            })

            clearTimeout(timer)
            if (!response.ok || !response.body) {
                lastError = `${provider.id} returned HTTP ${response.status}`
                continue
            }

            return { ok: true, provider: provider.id, model: provider.model, response }
        } catch (err) {
            clearTimeout(timer)
            lastError = `${provider.id} request failed (${err?.name === 'AbortError' ? 'timeout' : 'network'})`
        }
    }

    return {
        ok: false,
        status: 502,
        code: 'UPSTREAM_UNAVAILABLE',
        error: `Could not reach Groq or OpenRouter right now (${lastError}).`,
    }
}

export function extractDeltaFromSseLine(line) {
    const trimmed = line.trim()
    if (!trimmed.startsWith('data:')) return { type: 'ignore' }
    const data = trimmed.slice(5).trim()
    if (!data) return { type: 'ignore' }
    if (data === '[DONE]') return { type: 'done' }
    try {
        const parsed = JSON.parse(data)
        const delta = parsed?.choices?.[0]?.delta?.content
        if (typeof delta === 'string' && delta.length > 0) {
            return { type: 'delta', delta }
        }
    } catch {
        // Ignore partial or non-JSON SSE lines
    }
    return { type: 'ignore' }
}
