import assert from 'node:assert/strict'
import test from 'node:test'
import {
    buildProviderChain,
    extractDeltaFromSseLine,
    openProviderStream,
    validateMessages,
} from './_chatCore.js'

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

test('openProviderStream returns 503 NO_API_KEYS when env has no keys', async () => {
    const res = await openProviderStream({
        messages: [{ role: 'user', content: 'Tell me about Scritur' }],
        env: {},
    })
    assert.equal(res.ok, false)
    assert.equal(res.status, 503)
    assert.equal(res.code, 'NO_API_KEYS')
})

test('openProviderStream falls back from Groq 429 to OpenRouter', async () => {
    const calls = []
    const mockFetch = async (url) => {
        calls.push(url)
        if (url.includes('groq.com')) {
            return { ok: false, status: 429, body: null }
        }
        return { ok: true, status: 200, body: { mocked: true } }
    }

    const res = await openProviderStream({
        messages: [{ role: 'user', content: 'Stack?' }],
        env: { GROQ_API_KEY: 'gsk_1', OPENROUTER_API_KEY: 'or_1' },
        fetchImpl: mockFetch,
    })

    assert.equal(res.ok, true)
    assert.equal(res.provider, 'openrouter')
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
