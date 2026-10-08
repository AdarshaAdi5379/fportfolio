import { useEffect, useRef, useState } from 'react'

function Hero() {
    const heroRef = useRef(null)
    const visualRef = useRef(null)
    const [transformStyle, setTransformStyle] = useState('')

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReducedMotion) return

        let ticking = false

        const updateTransform = () => {
            if (!heroRef.current) return
            const rect = heroRef.current.getBoundingClientRect()
            const heroHeight = rect.height || 800

            // If hero has completely scrolled past viewport, do not compute
            if (rect.bottom < 0 || rect.top > window.innerHeight) {
                ticking = false
                return
            }

            const scrolled = Math.max(0, -rect.top)
            const progress = Math.min(scrolled / heroHeight, 1)

            const translateY = (progress * 65).toFixed(2)
            const rotateX = (progress * 4.5).toFixed(2)
            const rotateY = (progress * -3).toFixed(2)
            const scale = (1 - progress * 0.08).toFixed(3)

            setTransformStyle(
                `translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`
            )
            ticking = false
        }

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateTransform)
                ticking = true
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        updateTransform()

        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative pt-36 md:pt-48 pb-24 md:pb-36 bg-editorial-bg overflow-hidden border-b border-editorial-border"
        >
            <div className="editorial-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    {/* Left Column: Editorial Headline & Actions (7 Cols) */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        {/* Metadata Tag */}
                        <div className="flex flex-wrap items-center gap-3 mb-6 md:mb-8">
                            <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium">
                                FULL STACK | AI ENGINEER
                            </span>
                            <span className="w-1 h-1 rounded-full bg-editorial-muted/40" aria-hidden="true" />
                            <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium">
                                BENGALURU, INDIA
                            </span>
                        </div>

                        {/* Main Editorial Headline */}
                        <h1 className="text-hero-fluid font-light tracking-tight text-editorial-text leading-[1.05] max-w-2xl">
                            Building full stack web apps & <br />
                            <span className="font-normal">AI powered products</span>
                        </h1>

                        {/* Short Genuine Description from Resume */}
                        <p className="mt-6 md:mt-8 text-base md:text-lg text-editorial-muted max-w-xl leading-relaxed font-normal">
                            Software Engineer with hands-on experience building and deploying full stack web applications and AI-powered products. Experienced with React, TypeScript, Python, FastAPI, Django, Node.js, PostgreSQL, AWS, Docker, and RAG.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                            <a
                                href="#contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-editorial-accent hover:bg-editorial-accent-hover text-editorial-text text-xs uppercase tracking-editorial font-medium transition-colors"
                            >
                                <span>Discuss a project</span>
                                <span aria-hidden="true">→</span>
                            </a>
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial font-medium text-editorial-text/80 hover:text-editorial-text py-3 border-b border-transparent hover:border-editorial-text transition-all"
                            >
                                <span>View selected work</span>
                                <span aria-hidden="true">↓</span>
                            </a>
                        </div>

                        {/* Availability Status Indicator */}
                        <div className="mt-12 md:mt-16 flex items-center gap-3 pt-6 border-t border-editorial-border/60">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span className="text-xs text-editorial-muted font-normal">
                                Software Developer at Royal Epic • Creator of <a href="https://scritur.space" target="_blank" rel="noopener noreferrer" className="underline text-editorial-text hover:text-editorial-muted">scritur.space</a>
                            </span>
                        </div>
                    </div>

                    {/* Right Column: Large Visual Feature Area (5 Cols) */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end [perspective:1200px]">
                        <div
                            ref={visualRef}
                            style={{
                                transform: transformStyle || undefined,
                                transition: 'transform 0.1s cubic-bezier(0.2, 0, 0.2, 1)',
                                willChange: 'transform',
                            }}
                            className="w-full max-w-[460px] aspect-[4/5] bg-editorial-surface border border-editorial-border relative p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)]"
                        >
                            {/* Visual Grid Backdrop */}
                            <div
                                className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:2.5rem_2.5rem]"
                                aria-hidden="true"
                            />

                            {/* Top Card Metadata */}
                            <div className="relative z-10 flex items-start justify-between">
                                <div>
                                    <span className="text-[10px] uppercase tracking-editorial-wide text-editorial-muted block">
                                        IDENTITY
                                    </span>
                                    <h2 className="text-sm font-medium uppercase tracking-wider text-editorial-text mt-1">
                                        Adarsha K K
                                    </h2>
                                </div>
                                <span className="text-[11px] font-mono text-editorial-muted border border-editorial-border px-2 py-0.5 bg-white">
                                    FULL STACK | AI
                                </span>
                            </div>

                            {/* Center Graphic / Typography Presentation */}
                            <div className="relative z-10 my-auto py-6">
                                <div className="space-y-3">
                                    <p className="text-xs uppercase tracking-editorial text-editorial-muted">
                                        CORE STACK
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {['Python', 'TypeScript', 'React', 'FastAPI', 'Django', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'RAG', 'OpenAI', 'Gemini'].map((t) => (
                                            <span
                                                key={t}
                                                className="text-[11px] bg-white border border-editorial-border px-2.5 py-1 text-editorial-text font-normal"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-editorial-border/60">
                                    <p className="text-xs uppercase tracking-editorial text-editorial-muted mb-2">
                                        ACTIVE FOCUS
                                    </p>
                                    <p className="text-sm text-editorial-text/90 font-light leading-relaxed">
                                        Full Stack Web Apps, RAG Pipelines & Cloud Deployments
                                    </p>
                                </div>
                            </div>

                            {/* Bottom Card Footer */}
                            <div className="relative z-10 pt-4 border-t border-editorial-border flex items-center justify-between text-xs text-editorial-muted">
                                <span className="text-[10px] uppercase tracking-editorial font-medium text-editorial-text">BENGALURU, INDIA</span>
                                <a href="https://scritur.space" target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-editorial text-editorial-muted hover:text-editorial-text underline">
                                    scritur.space ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
