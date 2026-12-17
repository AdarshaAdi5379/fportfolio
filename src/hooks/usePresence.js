import { useEffect, useState } from 'react'
import { MOTION_TOKENS, computeNextPresenceState, prefersReducedMotion } from '../utils/motion'

/**
 * Synchronous Frame-0 enter/exit presence hook ('unmounted' | 'open' | 'closing').
 * Starts enter and exit CSS keyframe animations on the exact frame of user interaction
 * with zero requestAnimationFrame delay, and unmounts cleanly after exitDurationMs.
 */
export function usePresence(isOpen, exitDurationMs = MOTION_TOKENS.sheetExitMs) {
    const [phase, setPhase] = useState(() => (isOpen ? 'open' : 'unmounted'))

    // Synchronously derive immediate transitions during render so Frame 0 carries the new state
    const targetPhase = computeNextPresenceState(phase, isOpen, prefersReducedMotion())
    if (targetPhase !== phase && (isOpen || targetPhase === 'closing' || targetPhase === 'unmounted')) {
        setPhase(targetPhase)
    }

    useEffect(() => {
        if (phase !== 'closing') return undefined
        const timer = setTimeout(() => {
            setPhase('unmounted')
        }, exitDurationMs)
        return () => clearTimeout(timer)
    }, [phase, exitDurationMs])

    const effectivePhase = targetPhase
    return {
        isMounted: effectivePhase !== 'unmounted',
        isVisible: effectivePhase === 'open',
        isExiting: effectivePhase === 'closing',
        dataState: effectivePhase === 'unmounted' ? 'closed' : effectivePhase,
        phase: effectivePhase,
    }
}
