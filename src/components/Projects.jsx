import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, CheckCircle2, Cpu, ExternalLink, Github, X } from 'lucide-react'
import { resolveProjectHash } from '../utils/urlState'

function Projects() {
    const projects = useMemo(
        () => [
            {
                id: 'scritur',
                code: 'SC-01',
                shortName: 'Scritur AI',
                year: '2026',
                status: 'LIVE IN PRODUCTION',
                scale: '20+ Daily Users',
                badgeClass: 'bg-bottle text-ivory',
                title: 'Scritur: AI Learning Platform & RAG Engine',
                tagline: 'Multi-Source Knowledge Ingestion & Citation-Backed AI Study Suite',
                summary:
                    'An active production AI learning platform serving 20+ daily active users. Converts multi-modal materials — YouTube lectures, research PDFs, documentation, websites, and GitHub repositories — into an interactive AI tutor with cited streaming responses.',
                architectureFlow: [
                    { step: 'Multi-Source Ingestion', detail: 'Extracts transcripts from YouTube videos, OCR from PDFs, websites & code repositories.' },
                    { step: 'Semantic Vectorization', detail: 'Chunked embeddings indexed in ChromaDB vector database with metadata filtering.' },
                    { step: 'Streaming AI Orchestrator', detail: 'FastAPI backend streaming tokens with direct source citations from OpenAI.' },
                    { step: 'Personalized Learning Suite', detail: 'React client featuring automated flashcards, quizzes & spaced repetition tracking.' },
                ],
                metrics: [
                    '20+ active users on live production web platform',
                    'Sub-second RAG retrieval latency with ChromaDB vector search',
                    'Multi-tenant workspace isolation & guest account migration',
                    'Razorpay automated subscription billing & OAuth integration',
                ],
                challenges: [
                    'Mitigated hallucination in complex technical domains by enforcing strict source chunk citation anchors with direct timestamp/page jumping.',
                    'Engineered memory-efficient streaming chunk processors allowing instantaneous token delivery without server bottlenecks.',
                    'Built automated spaced repetition algorithms dynamically scheduling review sessions based on user quiz accuracy scores.',
                ],
                tech: ['React', 'FastAPI', 'Python', 'ChromaDB', 'PostgreSQL', 'OpenAI', 'Docker', 'RAG'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379',
                    live: 'https://scritur.space',
                },
            },
            {
                id: 'royal-epic',
                code: 'RE-02',
                shortName: 'Royal Epic',
                year: '2026',
                status: 'COMMERCIAL PLATFORM',
                scale: '120+ Orders',
                badgeClass: 'bg-vermilion text-ivory',
                title: 'Royal Epic Commercial E-Commerce & 22-Module ERP',
                tagline: 'Unified Multi-Channel Storefront, Enterprise Operations ERP & Mobile Sales CRM',
                summary:
                    'Architected and actively maintain the digital operations platform for Royal Epic Interior & Furniture. Integrates an end-to-end customer-facing e-commerce storefront with an automated 22-module administrative ERP and an Android Field Sales CRM app.',
                architectureFlow: [
                    { step: 'Storefront Experience', detail: 'Dynamic catalog, cart persistence, Razorpay checkout, and Three.js 3D room visualization.' },
                    { step: '22-Module Admin ERP', detail: 'Centralized management of 80+ products, 120+ orders, quotations, and automated invoice PDFs.' },
                    { step: 'Telecaller CRM', detail: 'Automated website lead capture, algorithmic lead assignment, and call activity logging.' },
                    { step: 'Android Field Sales App', detail: 'React Native & Expo app with GPS-validated site visits and real-time employee tracking.' },
                ],
                metrics: [
                    '120+ customer orders processed across retail & bespoke interior orders',
                    '80+ products cataloged with real-time stock & quotation generation',
                    'Reduced daily administrative operational overhead by ~40%',
                    'Integrated Gemini AI voice assistant for automated interior design consultation',
                ],
                challenges: [
                    'Engineered automated PDF invoice and quotation generator directly bound to live inventory and dynamic tax calculations.',
                    'Implemented GPS location verification algorithms in the mobile app to eliminate falsified field rep customer site logs.',
                    'Constructed role-based access control protecting customer financial records, supplier invoices, and employee logs.',
                ],
                tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'React Native', 'Razorpay', 'Three.js'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379',
                    live: null,
                },
            },
            {
                id: 'host',
                code: 'HS-03',
                shortName: 'HOST PaaS',
                year: '2026',
                status: 'CLOUD INFRASTRUCTURE',
                scale: '70+ Containers',
                badgeClass: 'bg-carbon-slate text-bed-lit',
                title: 'HOST: Multi-Tenant Cloud Deployment Platform',
                tagline: 'Automated Container Orchestration & Tenant Lifecycle Control Plane',
                summary:
                    'Engineered at Edubricz Technologies to provision, orchestrate, and supervise 50+ client web applications and WordPress installations running across a cluster of 70+ Docker containers on AWS EC2.',
                architectureFlow: [
                    { step: 'Nginx Ingress Routing', detail: 'Central reverse proxy handling dynamic SNI routing and automated SSL certificates.' },
                    { step: 'Django Control Plane', detail: 'Secure REST APIs enforcing RBAC, tenant lifecycle management, and resource allocation.' },
                    { step: 'Docker Orchestrator', detail: 'Automated multi-container provisioning with isolated CPU and RAM constraints.' },
                    { step: 'Resilient Persistence', detail: 'Scheduled off-peak encrypted database and asset backups to AWS S3 buckets.' },
                ],
                metrics: [
                    '50+ client web applications & CMS projects hosted and supervised',
                    '70+ Docker containers orchestrated across AWS EC2 instances',
                    'Automated tenant provisioning reducing environment setup time to minutes',
                    'Scheduled encrypted S3 snapshot backups with zero reported data loss incidents',
                ],
                challenges: [
                    'Designed multi-tenant container isolation preventing cross-tenant resource starvation on shared AWS EC2 compute.',
                    'Engineered automated database and file snapshot routines executing off-peak encrypted backups to AWS S3.',
                    'Built a unified React administration dashboard providing real-time container health diagnostics and restart controls.',
                ],
                tech: ['React', 'Django REST', 'Python', 'Docker', 'AWS EC2', 'AWS S3', 'Nginx', 'RBAC'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/host',
                    live: null,
                },
            },
            {
                id: 'sales-tracking',
                code: 'FS-04',
                shortName: 'Sales CRM',
                year: '2026',
                status: 'OPERATIONS PLATFORM',
                scale: '70+ Schools',
                badgeClass: 'bg-bottle text-ivory',
                title: 'Field Sales Route Optimization & Institution Analytics',
                tagline: 'Territory Route Planning & GPS-Verified Visit Logging Across 70+ Institutions',
                summary:
                    'Developed and deployed an operational sales tracking platform at Edubricz Technologies utilized daily by 8 field sales representatives coordinating school partner networks across 70+ institutions.',
                architectureFlow: [
                    { step: 'Route Planning Engine', detail: 'Google Maps API waypoint routing computing optimal daily travel paths.' },
                    { step: 'Geofenced Check-In', detail: 'GPS-validated visit timestamps with real-time location telemetry.' },
                    { step: 'REST Backend', detail: 'PHP/Node API persisting institution visit records and notes in MySQL.' },
                    { step: 'Analytics Dashboard', detail: 'Management portal tracking sales funnel velocity and mileage reimbursements.' },
                ],
                metrics: [
                    'Used daily by 8 active sales reps across 70+ educational institutions',
                    'Real-time territory coverage heatmaps and daily mileage accounting',
                    'Deployed on AWS EC2 & RDS with high-availability uptime',
                    'Streamlined reporting cycles from manual paper logs into instant digital sync',
                ],
                challenges: [
                    'Integrated Google Maps JavaScript API with responsive mobile layouts for reliable field operations on low-end cellular networks.',
                    'Engineered offline-capable visit draft caching ensuring rep notes are preserved even when internet connection drops.',
                ],
                tech: ['React', 'PHP', 'MySQL', 'Google Maps API', 'AWS EC2'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/salesTracking',
                    live: 'https://salestracking.edubricz.space/',
                },
            },
            {
                id: 'tumor-diagnosis',
                code: 'GM-05',
                shortName: 'GM-UNet MRI',
                year: '2025',
                status: 'DEEP LEARNING / MRI',
                scale: 'Clinical Vision',
                badgeClass: 'bg-vermilion text-ivory',
                title: 'GM-UNet Soft Tissue Tumor MRI Segmentation',
                tagline: 'Clinical Computer Vision Pipeline for Precise Lesion Boundary Extraction',
                summary:
                    'Deep learning medical computer vision pipeline applying GM-UNet and Visual Mamba architectures for automated segmentation and clinical classification of soft tissue tumors from MRI scans.',
                architectureFlow: [
                    { step: 'Preprocessing Pipeline', detail: 'OpenCV slice extraction, contrast normalization & adaptive histogram equalization.' },
                    { step: 'Feature Backbone', detail: 'EfficientNet combined with Visual Mamba for long-range spatial context.' },
                    { step: 'Decoder & Masking', detail: 'GM-UNet decoder with hybrid Dice & Focal loss boundary optimization.' },
                    { step: 'Inference Service', detail: 'Lightweight Flask API rendering color-coded lesion diagnostic overlays.' },
                ],
                metrics: [
                    'High Dice similarity coefficient and IoU boundary overlap scores',
                    'Evaluated across diverse MRI slice sequences and soft tissue contrast levels',
                    'Packaged into an automated inference API for clinical research review',
                ],
                challenges: [
                    'Formulated custom weighted loss functions to resolve severe background-to-tumor class imbalance.',
                    'Implemented efficient slice-wise data generators enabling training on memory-constrained GPUs.',
                ],
                tech: ['GM-UNet', 'TensorFlow', 'EfficientNet', 'Visual Mamba', 'OpenCV', 'Flask'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/soft-tissue-tumor-detection',
                    live: null,
                },
            },
        ],
        [],
    )

    const [selectedId, setSelectedId] = useState('scritur')
    const [activeId, setActiveId] = useState(null)
    const activeSlide = useMemo(() => projects.find((p) => p.id === selectedId) ?? projects[0], [selectedId, projects])
    const activeProject = useMemo(() => projects.find((p) => p.id === activeId) ?? null, [activeId, projects])
    const closeButtonRef = useRef(null)
    const modalContentRef = useRef(null)
    const previousFocusRef = useRef(null)

    const openProject = (id) => {
        previousFocusRef.current = document.activeElement
        setSelectedId(id)
        setActiveId(id)
        window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#project=${id}`)
    }

    const closeProject = useCallback(() => {
        setActiveId(null)
        if (window.location.hash.startsWith('#project=')) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
        }
        previousFocusRef.current?.focus?.()
    }, [])

    useEffect(() => {
        const validIds = projects.map((p) => p.id)
        const syncHash = () => {
            const matched = resolveProjectHash(window.location.hash, validIds)
            setActiveId(matched)
            if (matched) {
                setSelectedId(matched)
            }
        }
        syncHash()
        window.addEventListener('hashchange', syncHash)
        window.addEventListener('popstate', syncHash)
        return () => {
            window.removeEventListener('hashchange', syncHash)
            window.removeEventListener('popstate', syncHash)
        }
    }, [projects])

    useEffect(() => {
        if (!activeProject) return undefined
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeButtonRef.current?.focus()

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeProject()
                return
            }
            if (e.key === 'Tab' && modalContentRef.current) {
                const focusable = modalContentRef.current.querySelectorAll(
                    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                )
                if (!focusable.length) return
                const first = focusable[0]
                const last = focusable[focusable.length - 1]
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault()
                    last.focus()
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault()
                    first.focus()
                }
            }
        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [activeProject, closeProject])

    return (
        <section id="projects" className="relative py-20 md:py-24 border-b-[1.5px] border-carbon">
            <div className="shell">
                {/* Section Header */}
                <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-5">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none">
                        Shipped Production Systems
                    </h2>
                    <p className="max-w-md text-sm sm:text-base text-ink-secondary font-medium leading-snug">
                        Switch slides below to inspect each architecture or open the full case study.
                    </p>
                </div>

                {/* Raked Timetable Slide Rack Tabs */}
                <div role="tablist" aria-label="Production systems slides" className="flex flex-wrap items-end gap-y-2 px-1 sm:px-3">
                    {projects.map((proj, idx) => {
                        const isSelected = proj.id === activeSlide.id
                        return (
                            <button
                                key={proj.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() => setSelectedId(proj.id)}
                                className={`rake-box ${idx > 0 ? 'sm:-ml-[1.5px]' : ''} border-[1.5px] border-b-0 border-carbon px-4 py-2 transition-colors cursor-pointer ${
                                    isSelected
                                        ? 'bg-carbon text-bed-lit z-10'
                                        : 'bg-ivory-warm text-carbon hover:bg-ivory'
                                }`}
                            >
                                <span className="rake-unskew inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                    <span className="font-mono text-xs tabular-nums opacity-80">{proj.code}</span>
                                    <span>{proj.shortName}</span>
                                </span>
                            </button>
                        )
                    })}
                </div>

                {/* Flush Split Slide Plate (No nested bordered card) */}
                <article className="border-[1.5px] border-carbon grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Opaque Bible Ivory Pane */}
                    <div className="lg:col-span-7 bg-ivory p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-carbon/20">
                                <span className="font-mono text-xs font-semibold tabular-nums text-carbon">
                                    {activeSlide.code} · {activeSlide.year}
                                </span>
                                <span className={`font-display text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 ${activeSlide.badgeClass}`}>
                                    {activeSlide.status}
                                </span>
                            </div>

                            <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-carbon leading-tight mb-1.5">
                                {activeSlide.title}
                            </h3>

                            <p className="font-sans text-sm sm:text-base font-semibold text-vermilion mb-4">
                                {activeSlide.tagline}
                            </p>

                            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary mb-6">
                                {activeSlide.summary}
                            </p>

                            <ul className="mb-6 space-y-2 border-t border-carbon/20 pt-4">
                                {activeSlide.metrics.slice(0, 3).map((metric, mIdx) => (
                                    <li key={mIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-carbon font-medium">
                                        <span className="mt-1.5 h-2 w-2 bg-bottle flex-shrink-0" aria-hidden="true" />
                                        <span>{metric}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-1.5 mb-7">
                                {activeSlide.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => openProject(activeSlide.id)}
                                className="rake-box inline-flex items-center bg-carbon px-5 py-2.5 text-bed-lit hover:bg-carbon-slate transition-colors border-[1.5px] border-carbon cursor-pointer"
                            >
                                <span className="rake-unskew inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                    <span>Architecture Deep-Dive</span>
                                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                </span>
                            </button>

                            {activeSlide.links.live && (
                                <a
                                    href={activeSlide.links.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-bottle px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-ivory hover:bg-bottle-dark transition-colors"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Live Demo</span>
                                </a>
                            )}

                            {activeSlide.links.github && (
                                <a
                                    href={activeSlide.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-carbon hover:text-vermilion transition-colors py-2 px-3 underline"
                                >
                                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Repository</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Right Flush Carbon Pipeline Schedule */}
                    <button
                        type="button"
                        onClick={() => openProject(activeSlide.id)}
                        className="lg:col-span-5 text-left cursor-pointer bg-carbon text-ivory p-6 sm:p-8 lg:p-10 border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-carbon hover:bg-carbon-slate transition-colors flex flex-col justify-between group"
                    >
                        <div>
                            <div className="flex items-center justify-between pb-3 border-b border-ivory/20 mb-5">
                                <div className="flex items-center gap-2">
                                    <Cpu className="w-4 h-4 text-bed-lit" aria-hidden="true" />
                                    <span className="font-display text-base font-bold uppercase tracking-wider text-bed-lit">
                                        System Pipeline
                                    </span>
                                </div>
                                <span className="font-mono text-[11px] text-ink-onDarkMuted tabular-nums">
                                    4 STAGES
                                </span>
                            </div>

                            <div className="divide-y divide-ivory/15">
                                {activeSlide.architectureFlow.map((stage, sIdx) => (
                                    <div key={stage.step} className="py-3.5 first:pt-0 last:pb-0">
                                        <div className="font-mono text-xs font-semibold text-bed-lit mb-1 tabular-nums">
                                            0{sIdx + 1}. {stage.step}
                                        </div>
                                        <p className="text-xs sm:text-sm text-ink-onDarkMuted leading-relaxed">
                                            {stage.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-ivory/20 flex items-center justify-between font-mono text-xs text-ivory group-hover:text-bed-lit transition-colors">
                            <span>OPEN FULL CASE STUDY</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </div>
                    </button>
                </article>

                {/* Compact All-Systems Timetable Ledger */}
                <div className="mt-6 border-[1.5px] border-carbon bg-ivory-warm divide-y divide-carbon/20">
                    {projects.map((proj) => {
                        const isSelected = proj.id === activeSlide.id
                        return (
                            <div
                                key={proj.id}
                                className={`px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 transition-colors ${
                                    isSelected ? 'bg-ivory font-semibold' : 'hover:bg-ivory'
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedId(proj.id)}
                                    className="flex items-center gap-3 text-left cursor-pointer group"
                                >
                                    <span className={`font-mono text-xs px-2 py-0.5 tabular-nums ${proj.badgeClass}`}>
                                        {proj.code}
                                    </span>
                                    <span className="font-display text-lg font-bold uppercase tracking-tight text-carbon group-hover:text-vermilion transition-colors">
                                        {proj.shortName}
                                    </span>
                                    <span className="hidden md:inline text-sm text-ink-secondary font-normal">
                                        — {proj.tagline}
                                    </span>
                                </button>

                                <div className="flex items-center gap-4 ml-auto font-mono text-xs tabular-nums">
                                    <span className="text-ink-muted hidden sm:inline">{proj.scale}</span>
                                    <button
                                        type="button"
                                        onClick={() => openProject(proj.id)}
                                        className="inline-flex items-center gap-1 text-carbon hover:text-vermilion font-semibold underline cursor-pointer"
                                    >
                                        <span>Inspect</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Case Study Modal */}
            {activeProject &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-project-title"
                        data-lenis-prevent
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-carbon/80 backdrop-blur-sm"
                        onClick={closeProject}
                    >
                        <div
                            ref={modalContentRef}
                            data-lenis-prevent
                            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-carbon bg-ivory text-carbon animate-modal-in"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Carbon Modal Banner */}
                            <div className="bg-carbon text-ivory px-6 sm:px-9 py-4 flex items-center justify-between gap-4 border-b-[1.5px] border-carbon">
                                <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
                                    <span className={`font-display font-bold uppercase tracking-wider px-2.5 py-0.5 ${activeProject.badgeClass}`}>
                                        {activeProject.status}
                                    </span>
                                    <span className="text-bed-lit">{activeProject.code}</span>
                                    <span className="text-ivory/40">·</span>
                                    <span>{activeProject.year}</span>
                                </div>

                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={closeProject}
                                    className="w-10 h-10 flex items-center justify-center border border-ivory/30 text-ivory hover:bg-bed hover:text-carbon hover:border-bed transition-colors cursor-pointer"
                                    aria-label="Close modal"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>

                            <div className="p-6 sm:p-9 md:p-10">
                                <h3 id="modal-project-title" className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-carbon mb-1.5">
                                    {activeProject.title}
                                </h3>

                                <p className="font-sans text-sm sm:text-base font-semibold text-vermilion mb-5">
                                    {activeProject.tagline}
                                </p>

                                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-7">
                                    {activeProject.summary}
                                </p>

                                <div className="mb-7 border-[1.5px] border-carbon bg-ivory-warm p-5 sm:p-6">
                                    <span className="font-mono text-xs uppercase tracking-wider text-carbon font-semibold block mb-3">
                                        Key Verified Metrics &amp; Outcomes
                                    </span>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-carbon font-medium">
                                        {activeProject.metrics.map((metric, idx) => (
                                            <li key={idx} className="flex items-start gap-2.5">
                                                <span className="mt-1.5 h-2 w-2 bg-bottle flex-shrink-0" aria-hidden="true" />
                                                <span>{metric}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-7">
                                    <span className="font-mono text-xs uppercase tracking-wider text-ink-muted block mb-3 font-semibold">
                                        Architectural Decisions &amp; Engineering Challenges
                                    </span>
                                    <ul className="space-y-3 text-xs sm:text-sm text-ink-secondary">
                                        {activeProject.challenges.map((c, idx) => (
                                            <li key={idx} className="flex items-start gap-2.5">
                                                <CheckCircle2 className="w-4 h-4 text-bottle mt-0.5 flex-shrink-0" aria-hidden="true" />
                                                <span className="leading-relaxed">{c}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-8">
                                    <span className="font-mono text-xs uppercase tracking-wider text-ink-muted block mb-2.5 font-semibold">
                                        Stack &amp; Tools
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {activeProject.tech.map((t) => (
                                            <span key={t} className="font-mono text-xs border border-carbon/35 bg-ivory-warm px-2.5 py-1 text-carbon">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-5 border-t-[1.5px] border-carbon flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-3">
                                        {activeProject.links.live && (
                                            <a
                                                href={activeProject.links.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 bg-bottle px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-ivory hover:bg-bottle-dark transition-colors border-[1.5px] border-carbon"
                                            >
                                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>Visit Live Platform</span>
                                            </a>
                                        )}
                                        {activeProject.links.github && (
                                            <a
                                                href={activeProject.links.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 border-[1.5px] border-carbon bg-ivory px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                                            >
                                                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>View Codebase</span>
                                            </a>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={closeProject}
                                        className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-carbon transition-colors cursor-pointer"
                                    >
                                        Close [Esc]
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </section>
    )
}

export default Projects
