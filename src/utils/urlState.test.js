import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { resolveProjectHash, resolveViewMode } from './urlState.js'

describe('resolveViewMode', () => {
    it('enters story mode for ?v=story or #story', () => {
        assert.equal(resolveViewMode('?v=story', ''), 'story')
        assert.equal(resolveViewMode('', '#story'), 'story')
    })

    it('falls back to site mode when query/hash return to root or ?v=site', () => {
        assert.equal(resolveViewMode('', ''), 'site')
        assert.equal(resolveViewMode('?v=site', ''), 'site')
        assert.equal(resolveViewMode('', '#projects'), 'site')
    })
})

describe('resolveProjectHash', () => {
    const valid = ['scritur', 'royal-epic', 'host']

    it('returns matching project id for #project=<id>', () => {
        assert.equal(resolveProjectHash('#project=scritur', valid), 'scritur')
        assert.equal(resolveProjectHash('#project=host', valid), 'host')
    })

    it('returns null on unknown id or non-project hash (Back button)', () => {
        assert.equal(resolveProjectHash('#project=unknown', valid), null)
        assert.equal(resolveProjectHash('#projects', valid), null)
        assert.equal(resolveProjectHash('', valid), null)
    })
})
