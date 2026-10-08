import { useEffect, useMemo, useRef, useState } from 'react'
import { ExternalLink, Github, X } from 'lucide-react'

function Projects() {
    const projects = useMemo(
        () => [
            {
                id: 'scritur',
                number: '01',
                year: '2026',
                title: 'Scritur: AI Learning Platform',
                tagline: 'Searchable AI Tutor & RAG Knowledge Engine',
                description:
                    'Built and deployed an AI learning platform used by 20+ active users, turning YouTube videos, PDFs, documents, websites, and GitHub repositories into a searchable AI tutor with cited answers and streaming chat.',
                metrics: [
                    '20+ active users on live production platform',
                    'Multi-source ingestion: YouTube, PDFs, Web, GitHub',
                    'Sub-second RAG retrieval with ChromaDB & OpenAI',
                    'Razorpay subscriptions & Google/GitHub OAuth',
                ],
                whatIBuilt: [
                    'Built and deployed an AI learning platform used by 20+ active users with streaming chat and cited answers.',
                    'Added AI-powered flashcards, quizzes, personalized learning paths, spaced repetition, an AI Mentor, and progress tracking.',
                    'Built workspaces, Google and GitHub login, Razorpay subscriptions, usage limits, and guest account migration.',
                    'Implemented RAG-based search and LLM integration using FastAPI, PostgreSQL, ChromaDB, OpenAI, Docker, and React.',
                ],
                tech: ['React', 'FastAPI', 'PostgreSQL', 'ChromaDB', 'OpenAI', 'Docker', 'RAG', 'LangChain'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379',
                    live: 'https://scritur.space',
                },
                accentLabel: 'AI / RAG PLATFORM (LIVE)',
            },
            {
                id: 'royal-epic',
                number: '02',
                year: '2026',
                title: 'Royal Epic Interior & Furniture',
                tagline: 'eCommerce Platform & 22-Module Admin ERP',
                description:
                    'Built and manage the company’s e-commerce website and internal platform using React, TypeScript, Express, Supabase, and Razorpay.',
                metrics: [
                    '80+ products listed & cataloged',
                    '120+ customer orders processed',
                    '22-module admin ERP reducing manual work by ~40%',
                    'Gemini AI interior consultation & voice chat',
                ],
                whatIBuilt: [
                    'Developed product catalog, cart, checkout, orders, quotations, invoices, reviews, and customer enquiry flows.',
                    'Built a 22-module admin dashboard and streamlined daily operations, reducing manual work by around 40%.',
                    'Integrated Gemini-based AI features for interior consultation, including chat, voice interaction, and AI generated design ideas.',
                    'Handled production deployment, payments, database setup, CI/CD, domain configuration, maintenance, and new features.',
                ],
                tech: ['React', 'TypeScript', 'Express', 'Supabase', 'Razorpay', 'Gemini AI', 'Three.js'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379',
                    live: null,
                },
                accentLabel: 'COMMERCIAL ECOMMERCE & ERP',
            },
            {
                id: 'host',
                number: '03',
                year: '2026',
                title: 'HOST: Deployment Platform',
                tagline: 'Containerized Hosting Platform for 50+ Projects',
                description:
                    'Built at Edubricz Technologies to host and manage 50+ projects, including a majority of WordPress applications, across 70+ Docker and AWS EC2 containers.',
                metrics: [
                    '50+ projects & WordPress apps hosted and managed',
                    '70+ containers orchestrated across AWS EC2',
                    'Automated tenant setup, configuration & deployments',
                    'Automated S3 backups and application failover',
                ],
                whatIBuilt: [
                    'Automated tenant setup, configuration, Docker-based deployments, and application lifecycle workflows.',
                    'Built React dashboards and Django REST APIs for authentication, user roles, tenant management, and resource allocation.',
                    'Managed AWS EC2 deployments across 70+ containers, along with monitoring, backups, and application failover workflows.',
                ],
                tech: ['React', 'Django REST', 'Docker', 'AWS EC2', 'AWS S3', 'Nginx', 'RBAC'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/host',
                    live: null,
                },
                accentLabel: 'CLOUD PLATFORM & INFRASTRUCTURE',
            },
            {
                id: 'sales-tracking',
                number: '04',
                year: '2026',
                title: 'Sales Tracking & Field Route Platform',
                tagline: 'Field Team Operations Platform for 70+ Schools',
                description:
                    'Built and deployed a sales tracking system at Edubricz Technologies used by 8 salespeople across 70+ schools, helping manage visits, routes, and sales activity.',
                metrics: [
                    'Used by 8 active salespeople across 70+ schools',
                    'Google Maps integration for route & visit tracking',
                    'Deployed on AWS EC2 & RDS with live reporting',
                ],
                whatIBuilt: [
                    'Developed full-stack web application with React, PHP/Node APIs, and MySQL.',
                    'Built Google Maps integration, visit logging, route optimization, and reporting workflows.',
                    'Deployed on AWS cloud with role-based access for field reps and management.',
                ],
                tech: ['React', 'PHP', 'MySQL', 'Google Maps API', 'AWS EC2'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/salesTracking',
                    live: 'https://salestracking.edubricz.space/',
                },
                accentLabel: 'FIELD OPERATIONS & LOGISTICS',
            },
            {
                id: 'tumor-diagnosis',
                number: '05',
                year: '2025',
                title: 'GM-UNet Soft Tissue Tumor Diagnosis',
                tagline: 'Deep Learning MRI Segmentation & Medical Image Analysis',
                description:
                    'Medical imaging pipeline applying advanced deep learning architectures for precise soft tissue tumor boundary segmentation and clinical classification on MRI scans.',
                metrics: [
                    'Dice coefficient & IoU evaluation metrics',
                    'Integrated GAN and Visual Mamba feature extractors',
                    'Flask inference API with OpenCV pre-processing',
                ],
                whatIBuilt: [
                    'Implemented GM-UNet segmentation architecture in TensorFlow with custom loss formulations.',
                    'Built data augmentations and image normalization pipelines using OpenCV and NumPy.',
                    'Engineered lightweight Flask inference API to produce diagnostic overlay visualizations.',
                ],
                tech: ['GM-UNet', 'TensorFlow', 'EfficientNet', 'Visual Mamba', 'OpenCV', 'Flask'],
                links: {
                    github: 'https://github.com/AdarshaAdi5379/soft-tissue-tumor-detection',
                    live: null,
                },
                accentLabel: 'DEEP LEARNING / HEALTHCARE',
            },
        ],
        [],
    )

    const [activeId, setActiveId] = useState(null)
    const activeProject = useMemo(() => projects.find((p) => p.id === activeId) ?? null, [activeId, projects])
    const closeButtonRef = useRef(null)

    const openProject = (id) => {
        setActiveId(id)
        window.location.hash = `project=${id}`
    }

    const closeProject = () => {
        setActiveId(null)
        if (window.location.hash.startsWith('#project=')) {
            window.location.hash = 'projects'
        }
    }

    useEffect(() => {
        const onHash = () => {
            const hash = window.location.hash || ''
            if (hash.startsWith('#project=')) {
                const id = hash.replace('#project=', '')
                if (projects.some((p) => p.id === id)) {
                    setActiveId(id)
                }
            }
        }
        onHash()
        window.addEventListener('hashchange', onHash)
        return () => window.removeEventListener('hashchange', onHash)
    }, [projects])

    useEffect(() => {
        if (!activeProject) return undefined
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeProject()
            }
        }
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [activeProject])

    return (
        <section
            id="projects"
            className="py-24 md:py-36 bg-editorial-bg border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Section Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 md:mb-28">
                    <div className="lg:col-span-6">
                        <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            SELECTED PORTFOLIO
                        </span>
                        <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                            Featured Projects
                        </h2>
                    </div>
                    <div className="lg:col-span-6 flex items-end">
                        <p className="text-base md:text-lg text-editorial-muted font-normal leading-relaxed max-w-xl">
                            Real systems designed and built for real business workflows,
                            scalable infrastructure, and practical AI applications.
                        </p>
                    </div>
                </div>

                {/* Editorial Case Study List */}
                <div className="divide-y divide-editorial-border border-t border-b border-editorial-border">
                    {projects.map((project, idx) => {
                        const isEven = idx % 2 === 0
                        return (
                            <article
                                key={project.id}
                                className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center group"
                            >
                                {/* Left / Narrative Column (6 Cols) */}
                                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                                    {/* Number / Year Meta */}
                                    <div className="flex items-center gap-3 text-xs text-editorial-muted mb-4 font-mono">
                                        <span className="text-base text-editorial-text font-medium">{project.number}</span>
                                        <span aria-hidden="true">/</span>
                                        <span>{project.year}</span>
                                        <span aria-hidden="true">/</span>
                                        <span className="uppercase tracking-editorial text-[10px]">{project.accentLabel}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-3xl md:text-4xl font-light text-editorial-text tracking-tight mb-3">
                                        {project.title}
                                    </h3>

                                    {/* Tagline */}
                                    <p className="text-sm font-medium uppercase tracking-wider text-editorial-muted mb-6">
                                        {project.tagline}
                                    </p>

                                    {/* Description */}
                                    <p className="text-base text-editorial-text/85 font-normal leading-relaxed mb-6">
                                        {project.description}
                                    </p>

                                    {/* Verified Metrics Chips */}
                                    {project.metrics && (
                                        <div className="space-y-1.5 mb-8 pt-4 border-t border-editorial-border/60">
                                            {project.metrics.slice(0, 3).map((metric, mIdx) => (
                                                <div key={mIdx} className="flex items-center gap-2 text-xs text-editorial-text">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-editorial-accent flex-shrink-0" />
                                                    <span className="font-normal">{metric}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Technologies Badges */}
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs bg-editorial-surface border border-editorial-border px-3 py-1 text-editorial-text font-normal"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-6 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => openProject(project.id)}
                                            className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial font-medium text-editorial-text border-b border-editorial-text pb-1 hover:opacity-70 transition-opacity"
                                        >
                                            <span>Read Case Study</span>
                                            <span aria-hidden="true">→</span>
                                        </button>

                                        {project.links.github && (
                                            <a
                                                href={project.links.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-editorial text-editorial-muted hover:text-editorial-text transition-colors"
                                                aria-label={`${project.title} GitHub repository`}
                                            >
                                                <Github className="w-3.5 h-3.5" />
                                                <span>Code</span>
                                            </a>
                                        )}

                                        {project.links.live && (
                                            <a
                                                href={project.links.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-editorial text-editorial-muted hover:text-editorial-text transition-colors"
                                                aria-label={`${project.title} live demo`}
                                            >
                                                <ExternalLink className="w-3.5 h-3.5" />
                                                <span>Live Demo</span>
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Right / Editorial Showcase Visual (6 Cols) */}
                                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                                    <div
                                        onClick={() => openProject(project.id)}
                                        className="cursor-pointer group/card aspect-[16/10] bg-editorial-surface border border-editorial-border p-8 md:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-editorial-text"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs text-editorial-muted">
                                                {project.number} // ARCHITECTURE
                                            </span>
                                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted border border-editorial-border px-2.5 py-1 bg-white">
                                                {project.year}
                                            </span>
                                        </div>

                                        <div className="my-auto py-6">
                                            <h4 className="text-2xl font-light tracking-tight text-editorial-text mb-2 group-hover/card:translate-x-1 transition-transform">
                                                {project.title}
                                            </h4>
                                            <p className="text-xs text-editorial-muted font-normal">
                                                {project.tech.join(' • ')}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between text-xs text-editorial-muted pt-4 border-t border-editorial-border/60">
                                            <span className="text-[10px] uppercase tracking-editorial">
                                                CLICK TO EXPAND DETAILS
                                            </span>
                                            <span className="text-editorial-text text-sm">↗</span>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>

            {/* Case Study Modal Dialog */}
            {activeProject && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-project-title"
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/60 backdrop-blur-sm animate-fadeIn"
                    onClick={closeProject}
                >
                    <div
                        className="bg-white border border-editorial-border max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-12 relative shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={closeProject}
                            className="absolute top-6 right-6 p-2 text-editorial-muted hover:text-editorial-text border border-editorial-border hover:border-editorial-text transition-colors"
                            aria-label="Close project modal"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-3 text-xs text-editorial-muted mb-4 font-mono">
                            <span className="text-base text-editorial-text font-medium">{activeProject.number}</span>
                            <span aria-hidden="true">/</span>
                            <span>{activeProject.year}</span>
                            <span aria-hidden="true">/</span>
                            <span className="uppercase tracking-editorial text-[10px]">{activeProject.accentLabel}</span>
                        </div>

                        <h3 id="modal-project-title" className="text-3xl md:text-4xl font-light text-editorial-text tracking-tight mb-2">
                            {activeProject.title}
                        </h3>
                        <p className="text-sm font-medium uppercase tracking-wider text-editorial-muted mb-8">
                            {activeProject.tagline}
                        </p>

                        <div className="space-y-6 text-base text-editorial-text/90 font-normal leading-relaxed mb-8">
                            <p>{activeProject.description}</p>
                        </div>

                        {/* Verified Metrics */}
                        {activeProject.metrics && activeProject.metrics.length > 0 && (
                            <div className="mb-8 p-6 bg-editorial-surface border border-editorial-border">
                                <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-3">
                                    VERIFIED OUTCOMES & METRICS
                                </span>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-editorial-text">
                                    {activeProject.metrics.map((metric, idx) => (
                                        <li key={idx} className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-editorial-accent flex-shrink-0" />
                                            <span>{metric}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* What I Built */}
                        <div className="mb-8">
                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                                ENGINEERING CONTRIBUTIONS & ARCHITECTURE
                            </span>
                            <ul className="space-y-3 text-sm text-editorial-text/85">
                                {activeProject.whatIBuilt.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-editorial-text mt-2 flex-shrink-0" />
                                        <span className="leading-relaxed">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Tech Stack */}
                        <div className="mb-10">
                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-3">
                                TECHNOLOGIES UTILIZED
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {activeProject.tech.map((t) => (
                                    <span key={t} className="text-xs bg-editorial-surface border border-editorial-border px-3 py-1 text-editorial-text">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Links Footer */}
                        <div className="pt-6 border-t border-editorial-border flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                {activeProject.links.github && (
                                    <a
                                        href={activeProject.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-editorial-text border border-editorial-border px-4 py-2 hover:border-editorial-text transition-colors"
                                    >
                                        <Github className="w-4 h-4" />
                                        <span>View Code</span>
                                    </a>
                                )}
                                {activeProject.links.live && (
                                    <a
                                        href={activeProject.links.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial text-editorial-text bg-editorial-accent hover:bg-editorial-accent-hover px-4 py-2 transition-colors font-medium"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        <span>Visit Live System</span>
                                    </a>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={closeProject}
                                className="text-xs uppercase tracking-editorial text-editorial-muted hover:text-editorial-text"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Projects
