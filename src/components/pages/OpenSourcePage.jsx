import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { SOCIAL_PROFILES } from '../../config/seo'
import { ALL_OPEN_SOURCE_REPOS } from '../../data/portfolioData'
import PageShell from './PageShell'

function OpenSourcePage() {
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Open Source' }]}
            badge="14 Verified Repositories"
            title="Open-Source Codebases & AI Systems"
            subtitle="Public repositories across AI voice/workflow agents, multi-tenant FastAPI & Django backends, Spring Boot services, Cloudflare Workers edge caching, and systems tooling."
        >
            <div className="mb-8 border-[1.5px] border-carbon bg-carbon text-ivory p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm sm:text-base text-ink-onDarkMuted max-w-2xl">
                    29 public repositories maintained on GitHub covering backend engineering, RAG pipelines, hackathon winners, and cloud tooling.
                </p>
                <a
                    href={SOCIAL_PROFILES.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-bed px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-bed-lit transition-colors"
                >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Open GitHub Profile</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ALL_OPEN_SOURCE_REPOS.map((repo) => (
                    <article key={repo.name} className="border-[1.5px] border-carbon bg-ivory flex flex-col justify-between">
                        <div>
                            <div className="bg-carbon text-ivory px-5 py-3 flex items-center justify-between border-b-[1.5px] border-carbon">
                                <div className="flex items-center gap-2.5">
                                    <span className={`font-display text-xs font-bold px-2 py-0.5 ${repo.badgeClass}`}>
                                        {repo.code}
                                    </span>
                                    <span className="font-mono text-xs font-semibold tracking-wider text-ink-onDarkMuted">
                                        {repo.tag}
                                    </span>
                                </div>
                                <span className="font-mono text-[11px] text-bed-lit">{repo.category}</span>
                            </div>

                            <div className="p-6">
                                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-carbon mb-2">
                                    <a
                                        href={repo.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-vermilion transition-colors"
                                    >
                                        {repo.name}
                                    </a>
                                </h2>
                                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                                    {repo.description}
                                </p>
                            </div>
                        </div>

                        <div className="px-6 py-3.5 border-t border-carbon/20 bg-ivory-warm flex flex-wrap items-center justify-between gap-3">
                            <span className="font-mono text-xs text-carbon font-medium">{repo.stack}</span>
                            <div className="flex items-center gap-3 font-mono text-xs">
                                {repo.liveUrl && (
                                    <a
                                        href={repo.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-bottle font-semibold hover:underline"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Live</span>
                                    </a>
                                )}
                                <a
                                    href={repo.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-carbon font-semibold hover:text-vermilion underline"
                                >
                                    <span>Source</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </PageShell>
    )
}

export default OpenSourcePage
