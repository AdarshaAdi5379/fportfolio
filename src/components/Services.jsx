function Services() {
    const services = [
        {
            number: '01',
            category: 'DEVELOPMENT',
            title: 'Full Stack Web Development',
            description:
                'Build responsive, production-ready web applications and robust backend systems engineered with React, TypeScript, and modern API layers.',
            deliverables: [
                'React, TypeScript & Tailwind CSS Frontends',
                'FastAPI, Django & Node.js / Express APIs',
                'PostgreSQL, MySQL & Supabase Data Architecture',
                'Authentication, Multi-Tenant RBAC & Security',
                'Razorpay Payment & Automated Billing Gateways',
            ],
        },
        {
            number: '02',
            category: 'AI / ML',
            title: 'AI & Machine Learning Solutions',
            description:
                'Design and integrate practical AI workflows, custom models, and retrieval-augmented generation systems into web products.',
            deliverables: [
                'RAG Pipelines & ChromaDB Vector Search',
                'OpenAI & Gemini LLM Integrations',
                'Streaming Chat & Cited Document Q&A',
                'AI Mentors, Quizzes & Personalized Pathways',
            ],
        },
        {
            number: '03',
            category: 'INFRASTRUCTURE',
            title: 'Cloud & Deployment',
            description:
                'Deploy, automate, and maintain resilient production environments with containerization and cloud infrastructure.',
            deliverables: [
                'AWS EC2, S3 & Cloud Infrastructure',
                'Docker Multi-Container Orchestration',
                'GitHub Actions & Automated CI/CD Pipelines',
                'Monitoring, Encrypted Backups & Failover',
            ],
        },
        {
            number: '04',
            category: 'CONSULTING',
            title: 'Technical Architecture & Operations',
            description:
                'Translate business objectives into clean architectural roadmaps, admin ERP platforms, and performant implementation plans.',
            deliverables: [
                'Custom ERP & Admin Dashboard Systems',
                'Codebase Audits & Refactoring Roadmaps',
                'Database Schema & Lifecycle Optimization',
                'Operational Automation (Reducing Manual Overhead)',
            ],
        },
    ]

    return (
        <section
            id="services"
            className="py-24 md:py-36 bg-editorial-bg border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Section Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
                    <div className="lg:col-span-5">
                        <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            CAPABILITIES & EXPERTISE
                        </span>
                        <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                            Top Services
                        </h2>
                    </div>
                    <div className="lg:col-span-7 flex items-end">
                        <p className="text-base md:text-lg text-editorial-muted font-normal leading-relaxed max-w-xl">
                            I build and deploy production-ready web applications, AI-powered systems,
                            and cloud infrastructure for businesses, startups, and engineering teams.
                        </p>
                    </div>
                </div>

                {/* Horizontal Service Rows */}
                <div className="divide-y divide-editorial-border border-t border-b border-editorial-border">
                    {services.map((service) => (
                        <div
                            key={service.number}
                            className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 hover:bg-editorial-surface/50 transition-colors duration-300"
                        >
                            {/* Number & Category (3 Cols) */}
                            <div className="lg:col-span-3 flex flex-col justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-base text-editorial-text font-medium">
                                        {service.number}
                                    </span>
                                    <span className="text-editorial-muted" aria-hidden="true">/</span>
                                    <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium">
                                        {service.category}
                                    </span>
                                </div>
                            </div>

                            {/* Service Title & Description (5 Cols) */}
                            <div className="lg:col-span-5">
                                <h3 className="text-2xl md:text-3xl font-light text-editorial-text tracking-tight mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-base text-editorial-muted leading-relaxed font-normal">
                                    {service.description}
                                </p>
                            </div>

                            {/* Deliverables List (4 Cols) */}
                            <div className="lg:col-span-4 lg:pl-6 border-t lg:border-t-0 lg:border-l border-editorial-border/60 pt-6 lg:pt-0">
                                <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-3">
                                    KEY DELIVERABLES
                                </span>
                                <ul className="space-y-2 text-sm text-editorial-text/85">
                                    {service.deliverables.map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-2">
                                            <span className="w-1 h-1 rounded-full bg-editorial-accent flex-shrink-0" aria-hidden="true" />
                                            <span className="font-normal">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
