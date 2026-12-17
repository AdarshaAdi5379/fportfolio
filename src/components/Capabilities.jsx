import { Cpu, Database, Server, Smartphone } from 'lucide-react'

function Capabilities() {
    const pillars = [
        {
            icon: Database,
            code: 'CAP-01',
            chipClass: 'bg-bottle text-ivory',
            title: 'Full Stack & API Architecture',
            description:
                'Production-ready web applications with robust REST API layers, schema-first relational databases, and multi-tenant isolation.',
            skills: [
                'React, TypeScript & Vite',
                'FastAPI, Django REST & Express',
                'PostgreSQL, MySQL & Supabase',
                'RBAC & Razorpay Subscriptions',
            ],
        },
        {
            icon: Cpu,
            code: 'CAP-02',
            chipClass: 'bg-vermilion text-ivory',
            title: 'Applied AI & RAG Engineering',
            description:
                'Reliable AI integrated directly into user workflows — sub-second semantic search, citation provenance, and streaming token pipelines.',
            skills: [
                'RAG Pipelines & ChromaDB Vectors',
                'OpenAI & Gemini API Integration',
                'Streaming Chat & Citation Injection',
                'Spaced Repetition & Quiz Engines',
            ],
        },
        {
            icon: Server,
            code: 'CAP-03',
            chipClass: 'bg-carbon-slate text-bed-lit',
            title: 'Cloud & Container Infrastructure',
            description:
                'Containerized deployments, automated tenant provisioning, and reproducible continuous integration pipelines.',
            skills: [
                'Docker Multi-Container Orchestration',
                'AWS EC2 & S3 Encrypted Snapshots',
                'Nginx Reverse Proxy & SSL Automation',
                'GitHub Actions CI/CD & Linux Admin',
            ],
        },
        {
            icon: Smartphone,
            code: 'CAP-04',
            chipClass: 'bg-ivory text-carbon',
            title: 'Mobile & Field Operations',
            description:
                'Cross-platform field applications designed for real-world reliability, offline state caching, and location validation.',
            skills: [
                'React Native & Expo Ecosystem',
                'GPS Validation & Geofencing',
                'Firebase Cloud Messaging (FCM)',
                'Offline Data Caching & Sync',
            ],
        },
    ]

    return (
        <section id="capabilities" className="relative py-20 md:py-28 border-b-[1.5px] border-carbon">
            <div className="shell">
                <div data-fluid-rule className="mb-12 md:mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-6">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none text-balance">
                        Core Engineering Disciplines
                    </h2>
                    <p className="max-w-md text-base text-ink-secondary font-medium leading-relaxed text-pretty">
                        End-to-end delivery from database schema design to high-availability cloud deployments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pillars.map((item, idx) => {
                        const IconComponent = item.icon
                        return (
                            <article
                                key={item.code}
                                data-fluid-item
                                style={{ '--stagger': idx % 2 }}
                                className="border-[1.5px] border-carbon flex flex-col justify-between bg-ivory"
                            >
                                <div>
                                    <div className="bg-carbon text-ivory px-6 py-3.5 flex items-center justify-between border-b-[1.5px] border-carbon">
                                        <div className="flex items-center gap-3">
                                            <span className={`font-mono text-xs font-bold px-2 py-0.5 ${item.chipClass}`}>
                                                {item.code}
                                            </span>
                                            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-ivory">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <IconComponent className="w-4 h-4 text-bed-lit flex-shrink-0" aria-hidden="true" />
                                    </div>

                                    <p className="p-6 text-base text-ink-secondary leading-relaxed text-pretty">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="px-6 pb-6 pt-4 border-t border-carbon/20">
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-carbon">
                                        {item.skills.map((skill) => (
                                            <li key={skill} className="flex items-start gap-2">
                                                <span className="mt-1.5 w-1.5 h-1.5 bg-vermilion flex-shrink-0" aria-hidden="true" />
                                                <span>{skill}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Capabilities
