import { ArrowUpRight, Github } from 'lucide-react'

function RecentWork() {
    const repos = [
        {
            name: 'PayStream',
            description: 'Rule-driven payment-trigger platform recognized in Pine Labs AWS Hackathon.',
            stack: 'FastAPI • AWS • Python',
            url: 'https://github.com/AdarshaAdi5379/PayStream',
        },
        {
            name: 'salesTracking',
            description: 'Field sales tracking platform with Google Maps APIs and AWS deployment.',
            stack: 'React • PHP • MySQL • AWS',
            url: 'https://github.com/AdarshaAdi5379/salesTracking',
        },
        {
            name: 'ytllm',
            description: 'Interactive YouTube Q&A knowledge base with conversational retrieval.',
            stack: 'React • FastAPI • LLMs',
            url: 'https://github.com/AdarshaAdi5379/ytllm',
        },
        {
            name: 'fos',
            description: 'Pseudonymous expression platform centered around key-based cryptographic identity.',
            stack: 'React • Express • SQLite',
            url: 'https://github.com/AdarshaAdi5379/fos',
        },
    ]

    return (
        <section
            id="recent-work"
            className="py-24 md:py-36 bg-editorial-bg border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 md:mb-20">
                    <div>
                        <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            OPEN SOURCE & REPOSITORIES
                        </span>
                        <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                            More Recent Work
                        </h2>
                    </div>

                    <a
                        href="https://github.com/AdarshaAdi5379"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial font-medium text-editorial-text border-b border-editorial-text pb-1 hover:opacity-70 transition-opacity self-start sm:self-auto"
                    >
                        <Github className="w-4 h-4" />
                        <span>View All on GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* Repositories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {repos.map((repo) => (
                        <a
                            key={repo.name}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-8 bg-editorial-surface border border-editorial-border hover:border-editorial-text transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[10px] uppercase tracking-editorial text-editorial-muted">
                                        REPOSITORY
                                    </span>
                                    <ArrowUpRight className="w-4 h-4 text-editorial-muted group-hover:text-editorial-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </div>
                                <h3 className="text-xl font-light text-editorial-text tracking-tight mb-2">
                                    {repo.name}
                                </h3>
                                <p className="text-sm text-editorial-muted leading-relaxed font-normal mb-6">
                                    {repo.description}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-editorial-border/60">
                                <span className="text-xs font-mono text-editorial-text/70">
                                    {repo.stack}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default RecentWork
