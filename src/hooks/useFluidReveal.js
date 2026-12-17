import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../utils/motion'

/**
 * Progressive-enhanced below-the-fold composure observer.
 * Content stays 100% visible by default; only elements genuinely below the initial
 * viewport fold receive a calm, one-shot decelerating settle as they enter view.
 */
export function useFluidReveal(rootRef) {
    const initializedRef = useRef(false)

    useEffect(() => {
        const root = rootRef?.current
        if (!root || initializedRef.current) return undefined
        initializedRef.current = true

        if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
            return undefined
        }

        const targets = Array.from(root.querySelectorAll('[data-fluid-item], [data-fluid-rule]'))
        if (targets.length === 0) return undefined

        const foldThreshold = window.innerHeight * 0.92
        const pendingTargets = []

        for (const el of targets) {
            const rect = el.getBoundingClientRect()
            if (rect.top > foldThreshold) {
                el.setAttribute('data-fluid-state', 'pending')
                pendingTargets.push(el)
            } else {
                el.setAttribute('data-fluid-state', 'settled')
            }
        }

        if (pendingTargets.length === 0) return undefined

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.setAttribute('data-fluid-state', 'settled')
                        observer.unobserve(entry.target)
                    }
                }
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px',
            },
        )

        for (const el of pendingTargets) {
            observer.observe(el)
        }

        return () => observer.disconnect()
    }, [rootRef])
}
