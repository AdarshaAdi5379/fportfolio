import assert from 'node:assert/strict'
import test from 'node:test'
import {
    buildProviderChain,
    createThinkTagStripper,
    extractDeltaFromSseLine,
    openProviderStream,
    validateMessages,
} from './_chatCore.js'
import { retrieveKnowledge } from './_rag.js'

test('validateMessages rejects invalid payloads and oversize messages', () => {
    assert.equal(validateMessages(null).ok, false)
    assert.equal(validateMessages({ messages: [] }).ok, false)
    assert.equal(
        validateMessages({ messages: [{ role: 'system', content: 'hi' }] }).ok,
        false
    )
    assert.equal(
        validateMessages({ messages: [{ role: 'assistant', content: 'hi' }] }).ok,
        false
    )
    assert.equal(
        validateMessages({ messages: [{ role: 'user', content: 'x'.repeat(501) }] }).ok,
        false
    )
})

test('validateMessages trims messages and keeps last 10 ending on user', () => {
    const history = Array.from({ length: 12 }, (_, idx) => ({
        role: idx % 2 === 0 ? 'assistant' : 'user',
        content: `  msg-${idx}  `,
    }))
    history.push({ role: 'user', content: '  latest question  ' })

    const res = validateMessages({ messages: history })
    assert.equal(res.ok, true)
    assert.equal(res.messages.length, 10)
    assert.equal(res.messages[res.messages.length - 1].content, 'latest question')
})

test('buildProviderChain orders Groq primary and OpenRouter fallback', () => {
    assert.deepEqual(buildProviderChain({}), [])

    const chain = buildProviderChain({
        GROQ_API_KEY: 'gsk_test',
        OPENROUTER_API_KEY: 'sk-or-test',
        GROQ_MODEL: 'llama-3.1-8b-instant',
    })
    assert.equal(chain.length, 2)
    assert.equal(chain[0].id, 'groq')
    assert.equal(chain[0].model, 'llama-3.1-8b-instant')
    assert.equal(chain[1].id, 'openrouter')
    assert.equal(chain[1].model, 'openrouter/free')
})

test('extractDeltaFromSseLine parses deltas, [DONE], and ignores noise', () => {
    assert.deepEqual(extractDeltaFromSseLine(''), { type: 'ignore' })
    assert.deepEqual(extractDeltaFromSseLine(': keepalive'), { type: 'ignore' })
    assert.deepEqual(extractDeltaFromSseLine('data: [DONE]'), { type: 'done' })
    assert.deepEqual(
        extractDeltaFromSseLine('data: {"choices":[{"delta":{"content":"Scritur"}}]}'),
        { type: 'delta', delta: 'Scritur' }
    )
})

test('createThinkTagStripper strips split <think> blocks and preserves normal text', () => {
    const stripper = createThinkTagStripper()
    const chunks = ['<thi', 'nk>internal reasoning', ' here</th', 'ink>\n\nHello **world**!']
    let out = ''
    for (const chunk of chunks) {
        out += stripper.push(chunk)
    }
    out += stripper.flush()
    assert.equal(out, 'Hello **world**!')
})

test('retrieveKnowledge matches AI agents, current status, GitHub repos, and follow-ups', () => {
    const agentIds = retrieveKnowledge([
        { role: 'user', content: 'Which AI agent systems has Adarsha built?' },
    ]).map((c) => c.id)
    assert.ok(agentIds.includes('gh-ai-agents-voiceops-leadbrain'))
    assert.ok(agentIds.includes('proj-scritur'))

    const statusIds = retrieveKnowledge([
        { role: 'user', content: 'What is his current job and hiring availability?' },
    ]).map((c) => c.id)
    assert.ok(statusIds.includes('current-status-availability'))
    assert.ok(statusIds.includes('proj-royal-epic'))

    const followUpIds = retrieveKnowledge([
        { role: 'user', content: 'Tell me about GlobalNews API' },
        { role: 'assistant', content: 'It is a Cloudflare Worker proxy for GDELT.' },
        { role: 'user', content: 'What latency did it reduce?' },
    ]).map((c) => c.id)
    assert.ok(followUpIds.includes('gh-edge-infra-hackathon'))

    const backendIds = retrieveKnowledge([
        { role: 'user', content: 'Has he built anything with Spring Boot, Java, or FastAPI?' },
    ]).map((c) => c.id)
    assert.ok(backendIds.includes('gh-backend-enterprise'))
})

test('openProviderStream returns 503 NO_API_KEYS when env has no keys', async () => {
    const res = await openProviderStream({
        messages: [{ role: 'user', content: 'Tell me about Scritur' }],
        env: {},
    })
    assert.equal(res.ok, false)
    assert.equal(res.status, 503)
    assert.equal(res.code, 'NO_API_KEYS')
})

test('openProviderStream injects RAG context and falls back from Groq 429 to OpenRouter', async () => {
    const calls = []
    let capturedSystemPrompt = ''
    const mockFetch = async (url, init) => {
        calls.push(url)
        const parsedBody = JSON.parse(init.body)
        capturedSystemPrompt = parsedBody.messages[0].content
        if (url.includes('groq.com')) {
            return { ok: false, status: 429, body: null }
        }
        return { ok: true, status: 200, body: { mocked: true } }
    }

    const res = await openProviderStream({
        messages: [{ role: 'user', content: 'Tell me about VoiceOps and Lead Brain' }],
        env: { GROQ_API_KEY: 'gsk_1', OPENROUTER_API_KEY: 'or_1' },
        fetchImpl: mockFetch,
    })

    assert.equal(res.ok, true)
    assert.equal(res.provider, 'openrouter')
    assert.ok(res.retrievedIds.includes('gh-ai-agents-voiceops-leadbrain'))
    assert.match(capturedSystemPrompt, /VoiceOps/)
    assert.match(capturedSystemPrompt, /lead-brain/)
    assert.equal(calls.length, 2)
    assert.match(calls[0], /groq\.com/)
    assert.match(calls[1], /openrouter\.ai/)
})

test('openProviderStream returns 502 when all providers fail', async () => {
    const mockFetch = async () => ({ ok: false, status: 500, body: null })

    const res = await openProviderStream({
        messages: [{ role: 'user', content: 'Stack?' }],
        env: { GROQ_API_KEY: 'gsk_1', OPENROUTER_API_KEY: 'or_1' },
        fetchImpl: mockFetch,
    })

    assert.equal(res.ok, false)
    assert.equal(res.status, 502)
    assert.equal(res.code, 'UPSTREAM_UNAVAILABLE')
})
