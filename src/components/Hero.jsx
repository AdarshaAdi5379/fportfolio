import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, FileDown, Github, Linkedin, Mail, MessageSquare, ShieldCheck, Server, Cpu, Layers } from 'lucide-react'

function Hero({ onOpenStory, onOpenAssistant }) {
    const [blrTime, setBlrTime] = useState('')
    const boardRef = useRef(null)
    const [boardEntered, setBoardEntered] = useState(false)

    useEffect(() => {
        const board = boardRef.current
        if (!board) return undefined
        if (!('IntersectionObserver' in window)) {
            setBoardEntered(true)
            return undefined
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setBoardEntered(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1 },
        )
        observer.observe(board)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const updateClock = () => {
            if (document.hidden) return
            const formatted = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            }).format(new Date())
            setBlrTime(formatted)
        }
        updateClock()
        const timer = setInterval(updateClock, 1000)
        document.addEventListener('visibilitychange', updateClock)
        return () => {
            clearInterval(timer)
            document.removeEventListener('visibilitychange', updateClock)
        }
    }, [])

    const boardRows = [
        {
            slot: '08:30',
            code: 'SC',
            codeStyle: 'bg-bottle text-ivory',
            system: 'SCRITUR.SPACE',
            scale: '20+ USERS',
            status: 'LIVE <650MS',
            statusStyle: 'text-[#7EE2A8]',
            href: '#project=scritur',
        },
        {
            slot: '10:00',
            code: 'RE',
            codeStyle: 'bg-vermilion text-ivory',
            system: 'ROYAL EPIC ERP',
            scale: '120+ ORDERS',
            status: '22 MODULES',
            statusStyle: 'text-bed-lit',
            href: '#project=royal-epic',
        },
        {
            slot: '11:45',
            code: 'HS',
            codeStyle: 'bg-carbon-muted text-ivory border border-ivory/30',
            system: 'HOST CLOUD PAAS',
            scale: '70+ CONTAINERS',
            status: '50+ APPS',
            statusStyle: 'text-[#7EE2A8]',
            href: '#project=host',
        },
        {
            slot: '14:15',
            code: 'FS',
            codeStyle: 'bg-ivory text-carbon',
            system: 'FIELD SALES CRM',
            scale: '70+ SCHOOLS',
            status: '8 REPS DAILY',
            statusStyle: 'text-[#7EE2A8]',
            href: '#project=sales-tracking',
        },
        {
            slot: '16:00',
            code: 'PS',
            codeStyle: 'bg-bottle text-ivory',
            system: 'PAYSTREAM AWS',
            scale: 'PINE LABS',
            status: '1ST PLACE',
            statusStyle: 'text-bed-lit',
            href: '#repositories',
        },
    ]

    const highlights = [
        {
            icon: Layers,
            title: '22-MODULE ERP',
            detail: 'Inventory, Razorpay billing, telecaller CRM & GPS field mobile app.',
        },
        {
            icon: Server,
            title: '70+ CONTAINERS',
            detail: 'Multi-tenant Docker provisioning on AWS EC2 with encrypted S3 backups.',
        },
        {
            icon: Cpu,
            title: '<650MS RAG ENGINE',
            detail: 'YouTube, PDF & codebase ingestion with cited OpenAI streaming.',
        },
        {
            icon: ShieldCheck,
            title: 'ROLES & CONTRACTS',
            detail: 'Bengaluru & global remote. Available immediately for full-time or build.',
        },
    ]

    return (
        <section id="hero" className="relative pt-6 sm:pt-8 pb-12 sm:pb-16 border-b-[1.5px] border-carbon">
            <div className="shell">
                {/* Sub-rail sequence strip */}
                <div className="hero-rule-draw flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b-[1.5px] border-carbon">
                    <div className="flex flex-wrap items-center gap-5 sm:gap-8">
                        <div className="inline-flex items-center gap-2">
                            <span className="rake-box bg-carbon text-bed-lit px-2 py-0.5 font-display text-xs font-bold tabular-nums">
                                <span className="rake-unskew block">01</span>
                            </span>
                            <span className="font-display text-sm font-bold uppercase tracking-wider text-carbon">
                                Architect
                            </span>
                        </div>
                        <div className="inline-flex items-center gap-2">
                            <span className="rake-box bg-vermilion text-ivory px-2 py-0.5 font-display text-xs font-bold tabular-nums">
                                <span className="rake-unskew block">02</span>
                            </span>
                            <span className="font-display text-sm font-bold uppercase tracking-wider text-carbon">
                                Deploy
                            </span>
                        </div>
                        <div className="inline-flex items-center gap-2">
                            <span className="rake-box bg-bottle text-ivory px-2 py-0.5 font-display text-xs font-bold tabular-nums">
                                <span className="rake-unskew block">03</span>
                            </span>
                            <span className="font-display text-sm font-bold uppercase tracking-wider text-carbon">
                                Operate
                            </span>
                        </div>
                    </div>

                    <div className="font-mono text-xs font-medium text-carbon flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-bottle" aria-hidden="true" />
                        <span>OPEN TO ROLES &amp; CONTRACTS · BENGALURU</span>
                    </div>
                </div>

                {/* Main Split: Condensed Statement + Slanted Live Production Board */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-6">
                        <h1 className="hero-stage-1 font-display font-extrabold uppercase text-[clamp(3.5rem,6vw,5.375rem)] leading-[0.88] tracking-[-0.025em] text-carbon text-balance">
                            Software Built To Hold Under Load.
                        </h1>

                        <div className="hero-stage-2">
                            <p className="mt-6 max-w-xl text-base sm:text-lg text-ink-secondary leading-relaxed font-medium text-pretty">
                                I am a full-stack engineer with end-to-end production ownership—shipping commercial e-commerce ERPs, multi-tenant AWS Docker infrastructure, and live RAG AI systems.
                            </p>

                            {/* Actions */}
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <a
                                    id="hero-primary-cta"
                                    href="#projects"
                                    className="rake-box inline-flex items-center justify-center bg-carbon px-6 py-3 text-bed-lit hover:bg-carbon-slate transition-colors duration-200 border-[1.5px] border-carbon"
                                >
                                    <span className="rake-unskew tactile-inner inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                        <span>Inspect Shipped Systems</span>
                                        <ArrowDownRight className="action-arrow w-4 h-4" aria-hidden="true" />
                                    </span>
                                </a>

                                <a
                                    href="/Adarsha_.pdf"
                                    download
                                    className="rake-box inline-flex items-center justify-center bg-ivory px-6 py-3 text-carbon hover:bg-ivory-warm transition-colors duration-200 border-[1.5px] border-carbon"
                                >
                                    <span className="rake-unskew tactile-inner inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                        <FileDown className="action-down w-4 h-4" aria-hidden="true" />
                                        <span>Resume PDF</span>
                                    </span>
                                </a>

                                <div className="flex items-center gap-2 sm:ml-2">
                                    <a
                                        href="https://github.com/AdarshaAdi5379"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub Profile"
                                        className="w-11 h-11 flex items-center justify-center border-[1.5px] border-carbon bg-bed hover:bg-ivory text-carbon transition-colors duration-200"
                                    >
                                        <span className="tactile-inner flex items-center justify-center">
                                            <Github className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                    </a>
                                    <a
                                        href="https://linkedin.com/in/adarshakk"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn Profile"
                                        className="w-11 h-11 flex items-center justify-center border-[1.5px] border-carbon bg-bed hover:bg-ivory text-carbon transition-colors duration-200"
                                    >
                                        <span className="tactile-inner flex items-center justify-center">
                                            <Linkedin className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                    </a>
                                    <a
                                        href="mailto:adarshakk1234@gmail.com"
                                        aria-label="Send Email"
                                        className="w-11 h-11 flex items-center justify-center border-[1.5px] border-carbon bg-bed hover:bg-ivory text-carbon transition-colors duration-200"
                                    >
                                        <span className="tactile-inner flex items-center justify-center">
                                            <Mail className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Live Production Board */}
                    <div className="lg:col-span-6 lg:pt-1">
                        <div ref={boardRef} className={`production-board carbon-plate p-4 sm:p-6 lg:transform lg:skew-x-[-4deg] ${boardEntered ? 'has-entered' : ''}`}>
                            <div className="lg:transform lg:skew-x-[4deg]">
                                {/* Board Header */}
                                <div className="production-board-head relative flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-ivory/20 mb-3">
                                    <span className="font-display text-base sm:text-lg font-bold uppercase tracking-wider text-bed-lit">
                                        Production Board
                                    </span>
                                    <div className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-ivory border border-ivory/30 px-2.5 py-1">
                                        <span className="text-ink-onDarkMuted">BLR TIME</span>
                                        <span className="font-semibold text-bed-lit">{blrTime || '--:--:--'}</span>
                                    </div>
                                </div>

                                {/* Table Column Labels */}
                                <div className="grid grid-cols-12 gap-2 pb-2 border-b border-ivory/15 font-mono text-xs uppercase tracking-wider text-ink-onDarkMuted">
                                    <span className="col-span-2 hidden sm:block">Index</span>
                                    <span className="col-span-2 sm:col-span-1">ID</span>
                                    <span className="col-span-5 sm:col-span-4">System</span>
                                    <span className="col-span-3 hidden sm:block">Scale</span>
                                    <span className="col-span-5 sm:col-span-2 text-right">Status</span>
                                </div>

                                {/* Schedule Rows */}
                                <div className="production-board-rows divide-y divide-ivory/15">
                                    {boardRows.map((row, rIdx) => (
                                        <a
                                            key={row.code}
                                            href={row.href}
                                            style={{ '--row-idx': rIdx }}
                                            className="production-board-row grid grid-cols-12 gap-2 py-2.5 items-center hover:bg-carbon-slate transition-colors duration-200 px-1 -mx-1 group"
                                        >
                                            <span className="col-span-2 hidden sm:block font-mono text-xs tabular-nums text-ink-onDarkMuted">
                                                {row.slot}
                                            </span>
                                            <span className="col-span-2 sm:col-span-1">
                                                <span className={`inline-flex items-center justify-center w-7 h-6 font-display text-xs font-bold tracking-wider ${row.codeStyle}`}>
                                                    {row.code}
                                                </span>
                                            </span>
                                            <span className="board-row-title col-span-5 sm:col-span-4 font-display text-base sm:text-lg font-bold tracking-wide text-ivory group-hover:text-bed-lit truncate">
                                                {row.system}
                                            </span>
                                            <span className="col-span-3 hidden sm:block font-mono text-xs tabular-nums text-ink-onDarkMuted">
                                                {row.scale}
                                            </span>
                                            <span className={`col-span-5 sm:col-span-2 text-right font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${row.statusStyle}`}>
                                                {row.status}
                                            </span>
                                        </a>
                                    ))}
                                </div>

                                <div className="mt-3 pt-3 border-t border-ivory/20 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-onDarkMuted">
                                    <span>CLICK ANY ROW FOR ARCHITECTURAL SPEC</span>
                                    <div className="flex items-center gap-4">
                                        <button
                                            type="button"
                                            onClick={() => onOpenAssistant?.()}
                                            className="inline-flex items-center gap-1 text-bed-lit hover:underline cursor-pointer"
                                        >
                                            <span className="tactile-inner inline-flex items-center gap-1">
                                                <MessageSquare className="w-3 h-3" aria-hidden="true" />
                                                <span>ASK AI</span>
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => onOpenStory?.()}
                                            className="inline-flex items-center gap-1 text-bed-lit hover:underline cursor-pointer"
                                        >
                                            <span className="tactile-inner inline-flex items-center gap-1">
                                                <span>3D ARCHIVE</span>
                                                <ArrowUpRight className="action-arrow w-3 h-3" aria-hidden="true" />
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom 4-Cell Feature Strip */}
                <div className="hero-stage-3 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[1.5px] border-carbon bg-bed">
                    {highlights.map((item, idx) => {
                        const IconComponent = item.icon
                        return (
                            <div
                                key={item.title}
                                className={`p-5 flex items-start gap-3.5 hover:bg-ivory/40 transition-colors duration-300 ${
                                    idx < 3 ? 'border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-carbon' : ''
                                } ${idx === 1 ? 'sm:border-b-[1.5px] lg:border-b-0' : ''} ${idx === 0 || idx === 2 ? 'sm:border-r-[1.5px] border-carbon' : ''}`}
                            >
                                <div className="w-9 h-9 border-[1.5px] border-carbon bg-ivory flex items-center justify-center flex-shrink-0">
                                    <IconComponent className="w-4 h-4 text-carbon" aria-hidden="true" />
                                </div>
                                <div>
                                    <h2 className="font-display text-base font-bold uppercase tracking-wide text-carbon">
                                        {item.title}
                                    </h2>
                                    <p className="mt-1 text-xs leading-snug text-ink-secondary font-medium">
                                        {item.detail}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Hero
