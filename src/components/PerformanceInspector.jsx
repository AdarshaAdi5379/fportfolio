import { useEffect, useState } from 'react'
import { Activity, Cpu, Layers, Server, X, Zap } from 'lucide-react'
import { usePresence } from '../hooks/usePresence'

function PerformanceInspector({ isOpen, onClose }) {
    const [fps, setFps] = useState(60)
    const [domCount, setDomCount] = useState(0)
    const [memUsage, setMemUsage] = useState(null)
    const [viewport, setViewport] = useState({ w: 0, h: 0, dpr: 1 })
    const presence = usePresence(isOpen, 250)

    useEffect(() => {
        if (!isOpen) return undefined

        setDomCount(document.getElementsByTagName('*').length)
        setViewport({
            w: window.innerWidth,
            h: window.innerHeight,
            dpr: window.devicePixelRatio || 1,
        })

        if (performance && performance.memory) {
            setMemUsage({
                used: Math.round(performance.memory.usedJSHeapSize / (1024 * 1024)),
                total: Math.round(performance.memory.totalJSHeapSize / (1024 * 1024)),
            })
        }

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose()
            }
        }
        window.addEventListener('keydown', handleKeyDown)

        let frameCount = 0
        let lastTime = performance.now()
        let animId

        const measureFps = () => {
            frameCount++
            const now = performance.now()
            if (now - lastTime >= 1000) {
                setFps(Math.round((frameCount * 1000) / (now - lastTime)))
                frameCount = 0
                lastTime = now
            }
            animId = requestAnimationFrame(measureFps)
        }
        animId = requestAnimationFrame(measureFps)

        return () => {
            cancelAnimationFrame(animId)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])

    if (!presence.isMounted) return null

    return (
        <div
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            data-state={presence.dataState}
            className="fluid-scrim fixed inset-0 z-[60] flex items-center justify-center p-4 bg-carbon/80"
            onClick={onClose}
        >
            <div
                data-state={presence.dataState}
                className="fluid-sheet relative w-full max-w-xl border-2 border-carbon bg-ivory text-carbon"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Carbon Header */}
                <div className="bg-carbon text-ivory px-6 py-4 flex items-center justify-between border-b-[1.5px] border-carbon">
                    <div className="flex items-center gap-2.5">
                        <Activity className="w-4 h-4 text-bed-lit" aria-hidden="true" />
                        <div>
                            <h3 className="font-display text-base font-bold uppercase tracking-wider text-bed-lit">
                                Live Client Telemetry
                            </h3>
                            <p className="text-[11px] font-mono text-ink-onDarkMuted">
                                Measured in your current browser session
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-10 h-10 flex items-center justify-center border border-ivory/30 hover:bg-bed hover:text-carbon hover:border-bed text-ivory transition-colors cursor-pointer"
                        aria-label="Close Inspector"
                    >
                        <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                </div>

                <div className="p-6">
                    {/* Live Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5 font-mono tabular-nums">
                        <div className="border-[1.5px] border-carbon bg-ivory-warm p-3.5">
                            <span className="text-[10px] text-ink-muted uppercase block mb-1">
                                Frame Rate
                            </span>
                            <div className="text-2xl font-bold text-bottle">
                                {fps} <span className="text-xs text-carbon font-normal">FPS</span>
                            </div>
                        </div>

                        <div className="border-[1.5px] border-carbon bg-ivory-warm p-3.5">
                            <span className="text-[10px] text-ink-muted uppercase block mb-1">
                                DOM Nodes
                            </span>
                            <div className="text-2xl font-bold text-carbon">
                                {domCount}
                            </div>
                        </div>

                        <div className="border-[1.5px] border-carbon bg-ivory-warm p-3.5 col-span-2 sm:col-span-1">
                            <span className="text-[10px] text-ink-muted uppercase block mb-1">
                                Viewport
                            </span>
                            <div className="text-sm font-bold text-carbon truncate">
                                {viewport.w}×{viewport.h}
                                <span className="text-xs text-ink-muted font-normal ml-1">@{viewport.dpr}x</span>
                            </div>
                        </div>
                    </div>

                    {memUsage && (
                        <div className="border-[1.5px] border-carbon bg-ivory-warm p-3 mb-5 font-mono text-xs flex items-center justify-between tabular-nums">
                            <span className="text-ink-muted">JS Heap Allocation:</span>
                            <span className="text-carbon font-semibold">
                                {memUsage.used} MB / {memUsage.total} MB
                            </span>
                        </div>
                    )}

                    {/* Stack Architecture */}
                    <div className="border-t border-carbon/20 pt-4 font-mono text-xs">
                        <span className="text-[10px] uppercase tracking-wider text-vermilion block mb-2.5 font-semibold">
                            Runtime Architecture
                        </span>
                        <div className="grid grid-cols-2 gap-2 text-[11px] text-carbon">
                            <div className="flex items-center gap-1.5">
                                <Zap className="w-3.5 h-3.5 text-vermilion" aria-hidden="true" />
                                <span>React 18.3</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Layers className="w-3.5 h-3.5 text-bottle" aria-hidden="true" />
                                <span>Vite 6 ESM</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Cpu className="w-3.5 h-3.5 text-carbon" aria-hidden="true" />
                                <span>Lenis Smooth Scroll</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Server className="w-3.5 h-3.5 text-bottle" aria-hidden="true" />
                                <span>Tailwind CSS v3</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-carbon/20 flex items-center justify-between text-[11px] font-mono text-ink-muted">
                        <span>Self-hosted WOFF2 fonts</span>
                        <button
                            type="button"
                            onClick={onClose}
                            className="hover:text-carbon transition-colors uppercase font-semibold tracking-wider cursor-pointer"
                        >
                            Dismiss [Esc]
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PerformanceInspector
