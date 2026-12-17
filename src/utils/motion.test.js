import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
    MOTION_TOKENS,
    computeIndicatorStyle,
    computeNextPresenceState,
    computeSkewedClipPolygon,
    computeSlideDirection,
    extractSectionIdFromHash,
} from './motion.js'

describe('MOTION_TOKENS', () => {
    it('exposes frozen Apple-grade fluid durations and exit-faster-than-enter invariant', () => {
        assert.equal(Object.isFrozen(MOTION_TOKENS), true)
        assert.ok(MOTION_TOKENS.sheetExitMs < MOTION_TOKENS.sheetEnterMs)
        assert.ok(MOTION_TOKENS.sheetEnterMs >= 450)
        assert.match(MOTION_TOKENS.easeFluid, /^cubic-bezier\(/)
    })
})

describe('computeSlideDirection', () => {
    const ids = ['scritur', 'royal-epic', 'host', 'sales-tracking', 'tumor-diagnosis']

    it('returns 1 when moving forward and -1 when moving backward along the slide rack', () => {
        assert.equal(computeSlideDirection(ids, 'scritur', 'host'), 1)
        assert.equal(computeSlideDirection(ids, 'tumor-diagnosis', 'royal-epic'), -1)
    })

    it('returns 0 when selecting the same slide or invalid ids', () => {
        assert.equal(computeSlideDirection(ids, 'host', 'host'), 0)
        assert.equal(computeSlideDirection(ids, 'unknown', 'host'), 0)
        assert.equal(computeSlideDirection(null, 'scritur', 'host'), 0)
    })
})

describe('extractSectionIdFromHash', () => {
    it('extracts valid in-page section ids', () => {
        assert.equal(extractSectionIdFromHash('#hero'), 'hero')
        assert.equal(extractSectionIdFromHash('#projects'), 'projects')
        assert.equal(extractSectionIdFromHash('#contact'), 'contact')
    })

    it('ignores project modal deep links, story hash, and malformed selectors', () => {
        assert.equal(extractSectionIdFromHash('#project=scritur'), null)
        assert.equal(extractSectionIdFromHash('#story'), null)
        assert.equal(extractSectionIdFromHash('#'), null)
        assert.equal(extractSectionIdFromHash(''), null)
        assert.equal(extractSectionIdFromHash(null), null)
    })
})

describe('computeNextPresenceState', () => {
    it('transitions synchronously to open and through closing when motion is permitted', () => {
        assert.equal(computeNextPresenceState('unmounted', true, false), 'open')
        assert.equal(computeNextPresenceState('closing', true, false), 'open')
        assert.equal(computeNextPresenceState('open', false, false), 'closing')
        assert.equal(computeNextPresenceState('unmounted', false, false), 'unmounted')
    })

    it('unmounts immediately on close when prefers-reduced-motion is active', () => {
        assert.equal(computeNextPresenceState('unmounted', true, true), 'open')
        assert.equal(computeNextPresenceState('open', false, true), 'unmounted')
    })
})

describe('computeIndicatorStyle', () => {
    it('calculates relative offset and width immutably for active tab geometry', () => {
        const containerRect = { left: 200, width: 520 }
        const activeRect = { left: 310, width: 96 }
        const result = computeIndicatorStyle(activeRect, containerRect)

        assert.deepEqual(result, { opacity: 1, x: 110, width: 96 })
    })

    it('returns hidden zeroed geometry when no tab is active', () => {
        assert.deepEqual(computeIndicatorStyle(null, { left: 200, width: 520 }), {
            opacity: 0,
            x: 0,
            width: 0,
        })
    })
})

describe('computeSkewedClipPolygon', () => {
    it('computes a 4-vertex parallelogram polygon matching -11deg skew geometry', () => {
        const poly = computeSkewedClipPolygon({ x: 100, y: 0, width: 120, height: 40 }, 11)
        assert.match(poly, /^polygon\([^,]+, [^,]+, [^,]+, [^)]+\)$/)
        // Top-left X should be shifted right (+dx) relative to bottom-left X (-dx)
        const coords = poly
            .slice('polygon('.length, -1)
            .split(',')
            .map((pair) => pair.trim().split(' ').map((v) => parseFloat(v)))
        assert.equal(coords.length, 4)
        assert.ok(coords[0][0] > coords[3][0])
        assert.ok(coords[1][0] > coords[2][0])
    })

    it('returns collapsed zero polygon when rect is missing or empty', () => {
        assert.equal(
            computeSkewedClipPolygon(null),
            'polygon(0px 0px, 0px 0px, 0px 0px, 0px 0px)',
        )
    })
})
