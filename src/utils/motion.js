/**
 * Shared Apple-grade critically-damped fluid motion tokens and pure state utilities.
 * No external animation dependencies required.
 */
export const MOTION_TOKENS = Object.freeze({
    easeFluid: 'cubic-bezier(0.16, 1, 0.3, 1)',
    easeFluidSoft: 'cubic-bezier(0.22, 1, 0.36, 1)',
    easeExit: 'cubic-bezier(0.32, 0, 0.67, 0)',
    microMs: 220,
    railMs: 480,
    slideMs: 560,
    sheetEnterMs: 520,
    sheetExitMs: 250,
    heroEnterMs: 920,
    scrollDurationSec: 1.28,
    scrollOffsetPx: -84,
})

const RESERVED_NON_SECTION_HASHES = new Set(['story'])
const SECTION_ID_PATTERN = /^[a-zA-Z][a-zA-Z0-9_-]*$/

/**
 * Computes spatial direction (+1 forward, -1 backward, 0 unchanged) along an ordered rail.
 */
export function computeSlideDirection(orderedIds, previousId, nextId) {
    if (!Array.isArray(orderedIds) || !previousId || !nextId || previousId === nextId) {
        return 0
    }
    const prevIndex = orderedIds.indexOf(previousId)
    const nextIndex = orderedIds.indexOf(nextId)
    if (prevIndex === -1 || nextIndex === -1) {
        return 0
    }
    return nextIndex > prevIndex ? 1 : -1
}

/**
 * Extracts a safe DOM section ID from an anchor hash, excluding modal/mode deep links (#project=..., #story).
 */
export function extractSectionIdFromHash(hash) {
    if (typeof hash !== 'string' || !hash.startsWith('#') || hash.length < 2) {
        return null
    }
    const rawId = hash.slice(1)
    if (RESERVED_NON_SECTION_HASHES.has(rawId.toLowerCase()) || !SECTION_ID_PATTERN.test(rawId)) {
        return null
    }
    return rawId
}

/**
 * Pure reducer for synchronous Frame-0 enter/exit overlay presence phases ('unmounted' | 'open' | 'closing').
 */
export function computeNextPresenceState(currentPhase, isOpen, prefersReducedMotion = false) {
    if (isOpen) {
        return 'open'
    }
    if (prefersReducedMotion) {
        return 'unmounted'
    }
    if (currentPhase === 'unmounted' || currentPhase === 'closing') {
        return currentPhase
    }
    return 'closing'
}

/**
 * Computes immutable sliding tab carriage coordinates relative to its rail container.
 */
export function computeIndicatorStyle(activeRect, containerRect) {
    if (
        !activeRect ||
        !containerRect ||
        typeof activeRect.left !== 'number' ||
        typeof activeRect.width !== 'number' ||
        typeof containerRect.left !== 'number' ||
        activeRect.width <= 0
    ) {
        return Object.freeze({ opacity: 0, x: 0, width: 0 })
    }

    return Object.freeze({
        opacity: 1,
        x: Math.round((activeRect.left - containerRect.left) * 100) / 100,
        width: Math.round(activeRect.width * 100) / 100,
    })
}

/**
 * Computes a 4-vertex CSS clip-path polygon matching a skewX(-skewDeg) raked tab box
 * so a dual-layer active rail glides without z-index paint-order flips or contrast dips.
 */
export function computeSkewedClipPolygon(rect, skewDeg = 11) {
    if (
        !rect ||
        typeof rect.x !== 'number' ||
        typeof rect.y !== 'number' ||
        typeof rect.width !== 'number' ||
        typeof rect.height !== 'number' ||
        rect.width <= 0 ||
        rect.height <= 0
    ) {
        return 'polygon(0px 0px, 0px 0px, 0px 0px, 0px 0px)'
    }

    const rad = (skewDeg * Math.PI) / 180
    const dx = Math.round(((rect.height / 2) * Math.tan(rad)) * 100) / 100
    const padX = 1.5
    const top = Math.round((rect.y - 1) * 100) / 100
    const bottom = Math.round((rect.y + rect.height + 1) * 100) / 100
    const tlX = Math.round((rect.x + dx - padX) * 100) / 100
    const trX = Math.round((rect.x + rect.width + dx + padX) * 100) / 100
    const brX = Math.round((rect.x + rect.width - dx + padX) * 100) / 100
    const blX = Math.round((rect.x - dx - padX) * 100) / 100

    return `polygon(${tlX}px ${top}px, ${trX}px ${top}px, ${brX}px ${bottom}px, ${blX}px ${bottom}px)`
}

/**
 * Reads prefers-reduced-motion safely in browser or SSR/test environments.
 */
export function prefersReducedMotion() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return false
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
