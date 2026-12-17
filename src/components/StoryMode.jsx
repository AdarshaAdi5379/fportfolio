import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { usePresence } from '../hooks/usePresence'
import { playClickSound, playToneChord } from '../utils/sound'
import StoryCanvas from './StoryCanvas'

function StoryMode({ isOpen, onClose, soundEnabled, toggleSound }) {
    const [currentStep, setCurrentStep] = useState(0)
    const [chapterDirection, setChapterDirection] = useState(1)
    const [autoSpin, setAutoSpin] = useState(() =>
        typeof window !== 'undefined'
            ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : true,
    )
    const presence = usePresence(isOpen, 260)
    const lastChapterChangeRef = useRef(0)
    const wheelAccumRef = useRef(0)
    const wheelIdleTimerRef = useRef(null)
    const stepRef = useRef(currentStep)
    const soundRef = useRef(soundEnabled)
    const onCloseRef = useRef(onClose)

    stepRef.current = currentStep
    soundRef.current = soundEnabled
    onCloseRef.current = onClose

    const chapters = [
        {
            number: '00',
            title: "I didn't start with templates. I started with distributed systems.",
            subtitle: 'B.E. Computer Science & Engineering · PESITM · CGPA 8.0/10',
            body: 'Trained deeply in data structures, algorithms, network protocols, and database fundamentals. Won the Pine Labs AWS Hackathon with PayStream, an automated transactional trigger pipeline, and authored deep learning MRI segmentation research with GM-UNet.',
            tags: ['Algorithms', 'Distributed Systems', 'PostgreSQL', 'Python', 'Hackathon Winner'],
            stats: { label: 'Academic Standing', value: '8.0 CGPA' },
        },
        {
            number: '01',
            title: 'Orchestrating 70+ containers across 50+ production deployments.',
            subtitle: 'Full Stack Engineer @ Edubricz Technologies · HOST Platform',
            body: 'Engineered the control plane for HOST, provisioning client applications into isolated Docker containers on AWS EC2. Built Nginx ingress routing, Django REST RBAC, and off-peak encrypted database snapshot backups to AWS S3 buckets.',
            tags: ['AWS EC2 & S3', 'Docker Multi-Container', 'Nginx SNI', 'Django REST', 'Linux Admin'],
            stats: { label: 'Containers Supervised', value: '70+ Containers' },
        },
        {
            number: '02',
            title: 'From customer storefronts to a 22-module operational ERP.',
            subtitle: 'Software Developer @ Royal Epic Interior & Furniture',
            body: 'Architected the digital operations backbone: unified consumer e-commerce storefront with Razorpay payments, a 22-module administrative ERP managing 80+ products and 120+ orders, an automated telecaller CRM, and an Android Field Sales app with GPS validation.',
            tags: ['React & Node.js', '22-Module ERP', 'React Native Android', 'Supabase', 'Razorpay'],
            stats: { label: 'Processed Volume', value: '120+ Orders' },
        },
        {
            number: '03',
            title: 'Sub-second AI synthesis with strict citation provenance.',
            subtitle: 'Scritur AI Platform · Live at scritur.space',
            body: 'Engineered an active AI tutor platform serving 20+ daily active users. Converts multi-modal materials — YouTube lectures, research PDFs, and code repositories — into ChromaDB vector embeddings with streaming OpenAI responses and automated spaced repetition flashcards.',
            tags: ['FastAPI & Python', 'ChromaDB Vectors', 'OpenAI Streaming', 'Sub-second RAG', 'Live Production'],
            stats: { label: 'Daily Active Users', value: '20+ Active' },
        },
        {
            number: '04',
            title: "Let's build software that holds up when traffic hits.",
            subtitle: 'Software Engineer · Open for Full-Stack & Contract Roles',
            body: 'Looking for high-impact teams and contract engagements that prize architectural clarity, robust APIs, and end-to-end execution. Immediate availability for full-time roles and scoped technical builds.',
            tags: ['Bengaluru, India', 'Remote Worldwide', 'Full Stack & AI', 'Direct Email & WhatsApp'],
            stats: { label: 'Availability', value: 'Open Now' },
        },
    ]

    const goToChapter = (idx) => {
        if (idx >= 0 && idx < chapters.length && idx !== stepRef.current) {
            playClickSound(soundRef.current)
            lastChapterChangeRef.current = Date.now()
            wheelAccumRef.current = 0
            setChapterDirection(idx > stepRef.current ? 1 : -1)
            setCurrentStep(idx)
        }
    }

    const nextChapter = () => {
        if (stepRef.current < chapters.length - 1) {
            goToChapter(stepRef.current + 1)
        }
    }

    const prevChapter = () => {
        if (stepRef.current > 0) {
            goToChapter(stepRef.current - 1)
        }
    }

    useEffect(() => {
        if (!isOpen) return undefined
        playToneChord(soundRef.current)
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prevOverflow
            clearTimeout(wheelIdleTimerRef.current)
        }
    }, [isOpen])

    useEffect(() => {
        if (!isOpen) return undefined

        const handleWheel = (e) => {
            const now = Date.now()
            if (now - lastChapterChangeRef.current < 260) {
                wheelAccumRef.current = 0
                return
            }

            wheelAccumRef.current += e.deltaY
            clearTimeout(wheelIdleTimerRef.current)
            wheelIdleTimerRef.current = setTimeout(() => {
                wheelAccumRef.current = 0
            }, 180)

            if (wheelAccumRef.current >= 45 && stepRef.current < chapters.length - 1) {
                nextChapter()
            } else if (wheelAccumRef.current <= -45 && stepRef.current > 0) {
                prevChapter()
            }
        }

        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'PageDown') {
                e.preventDefault()
                nextChapter()
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault()
                prevChapter()
            } else if (e.key === 'Home') {
                e.preventDefault()
                goToChapter(0)
            } else if (e.key === 'End') {
                e.preventDefault()
                goToChapter(chapters.length - 1)
            } else if (e.key === 'Escape') {
                onCloseRef.current()
            }
        }

        let touchStartY = 0
        let touchStartX = 0
        const handleTouchStart = (e) => {
            touchStartY = e.touches[0].clientY
            touchStartX = e.touches[0].clientX
        }
        const handleTouchEnd = (e) => {
            const diffY = touchStartY - e.changedTouches[0].clientY
            const diffX = touchStartX - e.changedTouches[0].clientX
            if (Math.abs(diffY) > 40 && Math.abs(diffY) > Math.abs(diffX)) {
                if (diffY > 0) nextChapter()
                else prevChapter()
            }
        }

        window.addEventListener('wheel', handleWheel, { passive: true })
        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('touchstart', handleTouchStart, { passive: true })
        window.addEventListener('touchend', handleTouchEnd, { passive: true })

        return () => {
            window.removeEventListener('wheel', handleWheel)
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('touchstart', handleTouchStart)
            window.removeEventListener('touchend', handleTouchEnd)
        }
    }, [isOpen])

    if (!presence.isMounted) return null

    const chapter = chapters[currentStep]

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="3D Systems Archive"
            data-state={presence.dataState}
            className="fluid-scrim fixed inset-0 z-[60] flex flex-col justify-between px-5 py-4 sm:px-8 sm:py-6 md:px-12 md:py-7 bg-carbon text-ivory select-none overflow-hidden touch-none"
        >
            <StoryCanvas chapterIndex={currentStep} autoSpin={autoSpin} />

            {/* Top Navigation */}
            <header className="relative z-10 flex items-center justify-between pb-3 border-b border-ivory/25 bg-carbon/85 px-4 py-2.5 -mx-4">
                <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold uppercase tracking-wider text-bed-lit">
                        Adarsha K K
                    </span>
                    <span className="text-ivory/30">·</span>
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-onDarkMuted tabular-nums">
                        3D Archive · {chapter.number}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="hidden md:inline-flex items-center px-3 py-1 border border-ivory/25 text-[11px] font-mono text-ink-onDarkMuted">
                        Scroll or Drag Anywhere
                    </div>

                    <button
                        type="button"
                        onClick={() => setAutoSpin((s) => !s)}
                        aria-pressed={autoSpin}
                        className="inline-flex items-center gap-1.5 h-10 px-3 border border-ivory/25 hover:bg-carbon-slate text-xs font-mono text-ink-onDarkMuted hover:text-bed-lit transition-colors cursor-pointer"
                        aria-label={autoSpin ? 'Pause 3D Rotation' : 'Resume 3D Rotation'}
                        title={autoSpin ? 'Pause 3D Rotation' : 'Resume 3D Rotation'}
                    >
                        {autoSpin ? (
                            <Pause className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                        ) : (
                            <Play className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">{autoSpin ? 'Spin On' : 'Spin Off'}</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleSound}
                        aria-pressed={soundEnabled}
                        className="w-10 h-10 flex items-center justify-center border border-ivory/25 hover:bg-carbon-slate text-ink-onDarkMuted hover:text-bed-lit transition-colors cursor-pointer"
                        aria-label={soundEnabled ? 'Mute Audio' : 'Unmute Audio'}
                    >
                        {soundEnabled ? <Volume2 className="w-4 h-4 text-bed-lit" aria-hidden="true" /> : <VolumeX className="w-4 h-4" aria-hidden="true" />}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center gap-2 h-10 border border-bed-lit bg-bed px-4 font-display text-xs font-bold uppercase tracking-wider text-carbon hover:bg-bed-lit transition-colors cursor-pointer"
                    >
                        <span>Back to Timetable</span>
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                </div>
            </header>

            {/* Solid Opaque Carbon Reading Plate */}
            <main className="relative z-10 max-w-3xl mx-auto my-auto w-full">
                <div className="bg-carbon/90 border-[1.5px] border-ivory/30 p-5 sm:p-7 overflow-hidden">
                    <div
                        key={chapter.number}
                        style={{ '--slide-dir': chapterDirection }}
                        className="slide-rack-content"
                    >
                        <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-ivory leading-[0.98] mb-3 text-balance">
                            {chapter.title}
                        </h2>

                        <p className="font-sans text-sm sm:text-base font-semibold text-bed-lit mb-4">
                            {chapter.subtitle}
                        </p>

                        <p className="text-sm sm:text-base text-ink-onDarkMuted leading-relaxed mb-6">
                            {chapter.body}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-6 pt-5 border-t border-ivory/20">
                            <div className="flex flex-wrap gap-2">
                                {chapter.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="font-mono text-xs px-2.5 py-1 border border-ivory/25 bg-carbon-slate text-ivory"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="font-mono text-right">
                                <span className="text-[10px] text-ink-onDarkMuted uppercase tracking-wider block">
                                    {chapter.stats.label}
                                </span>
                                <span className="font-display text-2xl font-bold uppercase text-bed-lit tabular-nums">
                                    {chapter.stats.value}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Progress Controls */}
            <footer className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-ivory/25 bg-carbon/85 px-4 py-2.5 -mx-4">
                <div className="flex items-center gap-1.5">
                    {chapters.map((ch, idx) => (
                        <button
                            key={ch.number}
                            type="button"
                            onClick={() => goToChapter(idx)}
                            className="py-3 px-1 flex items-center cursor-pointer group"
                            aria-label={`Jump to chapter ${ch.number}`}
                            aria-current={idx === currentStep ? 'step' : undefined}
                        >
                            <span
                                className={`block h-2 transition-all duration-500 [transition-timing-function:var(--ease-fluid-soft)] ${
                                    idx === currentStep
                                        ? 'w-12 bg-bed-lit'
                                        : 'w-4 bg-ivory/25 group-hover:bg-ivory/50'
                                }`}
                            />
                        </button>
                    ))}
                    <span className="font-mono tabular-nums text-xs text-ink-onDarkMuted ml-2">
                        0{currentStep + 1} / 0{chapters.length}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={prevChapter}
                        disabled={currentStep === 0}
                        className="inline-flex items-center gap-1.5 border border-ivory/25 px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-carbon-slate disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Prev</span>
                    </button>

                    {currentStep < chapters.length - 1 ? (
                        <button
                            type="button"
                            onClick={nextChapter}
                            className="inline-flex items-center gap-1.5 bg-bed px-6 py-2 font-display text-xs font-bold uppercase tracking-wider text-carbon hover:bg-bed-lit transition-colors cursor-pointer"
                        >
                            <span>Next Chapter</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                    ) : (
                        <a
                            href="#contact"
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 bg-bottle px-6 py-2 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-bottle-dark transition-colors"
                        >
                            <span>Let&apos;s Connect</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                    )}
                </div>
            </footer>
        </div>
    )
}

export default StoryMode
