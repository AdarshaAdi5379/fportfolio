function Experience() {
    const timelineItems = [
        {
            number: '01',
            category: 'SOFTWARE DEVELOPMENT',
            period: 'May 2026 — Present',
            role: 'Software Developer',
            organization: 'Royal Epic Interior & Furniture • Bengaluru',
            summary:
                'Build and manage the company’s e-commerce website and internal platform using React, TypeScript, Express, Supabase, and Razorpay.',
            highlights: [
                'Developed the product catalog, cart, checkout, orders, quotations, invoices, reviews, and customer enquiry flows, with 80+ products listed and 120+ orders processed.',
                'Built a 22-module admin dashboard and streamlined daily operations, reducing manual work by around 40%.',
                'Integrated Gemini-based AI features for interior consultation, including chat, voice interaction, and AI generated design ideas.',
                'Handle production deployment, payments, database setup, CI/CD, domain configuration, maintenance, and new feature development.',
            ],
        },
        {
            number: '02',
            category: 'FULL STACK DEVELOPMENT',
            period: 'Jan 2026 — Apr 2026',
            role: 'Full Stack Developer',
            organization: 'Edubricz Technologies • Bengaluru',
            summary:
                'Worked on HOST, a deployment platform used to host and manage 50+ projects, including a majority of WordPress applications.',
            highlights: [
                'Automated tenant setup, configuration, Docker-based deployments, and application lifecycle workflows.',
                'Built React dashboards and Django REST APIs for authentication, user roles, tenant management, and resource allocation.',
                'Managed AWS EC2 deployments across 70+ containers, along with monitoring, backups, and application failover workflows.',
                'Built and deployed a sales tracking system used by 8 salespeople across 70+ schools, helping manage visits, routes, and sales activity.',
            ],
        },
        {
            number: '03',
            category: 'AI PLATFORM ENGINEERING',
            period: '2026',
            role: 'Creator & Lead Engineer',
            organization: 'Scritur (scritur.space)',
            summary:
                'Built and deployed an AI learning platform used by 20+ active users, turning YouTube videos, PDFs, documents, websites, and GitHub repositories into a searchable AI tutor with cited answers and streaming chat.',
            highlights: [
                'Added AI-powered flashcards, quizzes, personalized learning paths, spaced repetition, an AI Mentor, and progress tracking.',
                'Built workspaces, Google & GitHub OAuth, Razorpay subscriptions, usage limits, and guest account migration.',
                'Implemented RAG-based search and LLM integration using FastAPI, PostgreSQL, ChromaDB, OpenAI, Docker, and React.',
            ],
        },
        {
            number: '04',
            category: 'EDUCATION',
            period: '2022 — 2026',
            role: 'B.E. in Computer Science and Engineering',
            organization: 'PES Institute of Technology and Management, Shivamogga',
            summary:
                'Bachelor of Engineering in Computer Science and Engineering (Visvesvaraya Technological University).',
            highlights: [
                'Graduated with CGPA: 8.0 / 10',
                'Strong foundation in distributed systems, algorithms, database architecture, and machine learning.',
            ],
        },
    ]

    return (
        <section
            id="experience"
            className="py-24 md:py-36 bg-editorial-surface border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Section Header */}
                <div className="max-w-3xl mb-16 md:mb-24">
                    <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                        TIMELINE & CAREER
                    </span>
                    <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                        Experience & Education
                    </h2>
                </div>

                {/* Timeline Rows */}
                <div className="divide-y divide-editorial-border border-t border-b border-editorial-border">
                    {timelineItems.map((item) => (
                        <div
                            key={item.number}
                            className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
                        >
                            {/* Left Metadata Column (4 Cols) */}
                            <div className="lg:col-span-4 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 text-editorial-muted text-xs mb-3">
                                        <span className="font-mono text-sm text-editorial-text font-medium">
                                            {item.number}
                                        </span>
                                        <span aria-hidden="true">/</span>
                                        <span className="uppercase tracking-editorial text-[10px] font-medium">
                                            {item.category}
                                        </span>
                                    </div>
                                    <span className="text-sm font-mono text-editorial-muted">
                                        {item.period}
                                    </span>
                                </div>
                            </div>

                            {/* Right Content Column (8 Cols) */}
                            <div className="lg:col-span-8">
                                <h3 className="text-2xl md:text-3xl font-light text-editorial-text tracking-tight mb-2">
                                    {item.role}
                                </h3>
                                <p className="text-sm uppercase tracking-wider text-editorial-muted font-medium mb-6">
                                    {item.organization}
                                </p>

                                <p className="text-base text-editorial-text/85 font-normal leading-relaxed mb-6">
                                    {item.summary}
                                </p>

                                {item.highlights && item.highlights.length > 0 && (
                                    <ul className="space-y-2.5 pt-4 border-t border-editorial-border/60 text-sm text-editorial-muted">
                                        {item.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <span className="w-1.5 h-1.5 rounded-full bg-editorial-text/40 mt-2 flex-shrink-0" aria-hidden="true" />
                                                <span className="text-editorial-text/80 leading-relaxed font-normal">{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
