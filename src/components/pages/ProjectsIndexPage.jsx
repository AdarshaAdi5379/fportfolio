import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { CASE_STUDIES } from '../../data/portfolioData'
import PageShell from './PageShell'

function ProjectsIndexPage() {
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
            badge="05 Production Case Studies"
            title="Shipped Production Systems"
            subtitle="End-to-end engineering case studies covering problem scope, system architecture, personal ownership, production metrics, and verified repositories."
        >
            <div className="space-y-8">
                {CASE_STUDIES.map((study) => (
                    <article key={study.id} className="border-[1.5px] border-carbon bg-ivory grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-carbon/20">
                                    <span className="font-mono text-xs font-semibold tabular-nums text-carbon">
                                        {study.code} · {study.year} · {study.scale}
                                    </span>
                                    <span className={`font-display text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 ${study.badgeClass}`}>
                                        {study.status}
                                    </span>
                                </div>

                                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-carbon mb-1.5">
                                    <a href={`/projects/${study.id}`} className="hover:text-vermilion transition-colors">
                                        {study.title}
                                    </a>
                                </h2>

                                <p className="font-sans text-sm sm:text-base font-semibold text-vermilion mb-3">
                                    {study.tagline}
                                </p>

                                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-5">
                                    {study.summary}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {study.tech.map((t) => (
                                        <span key={t} className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-carbon/20">
                                <a
                                    href={`/projects/${study.id}`}
                                    className="rake-box inline-flex items-center bg-carbon px-5 py-2.5 text-bed-lit hover:bg-carbon-slate transition-colors border-[1.5px] border-carbon"
                                >
                                    <span className="rake-unskew inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                        <span>Read Full Case Study</span>
                                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                </a>

                                {study.links.live && (
                                    <a
                                        href={study.links.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-bottle px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-ivory hover:bg-bottle-dark transition-colors"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Live Platform</span>
                                    </a>
                                )}

                                {study.links.github && (
                                    <a
                                        href={study.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-carbon hover:text-vermilion py-2 px-2 underline"
                                    >
                                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Repository</span>
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-4 bg-carbon text-ivory p-6 sm:p-8 border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-carbon flex flex-col justify-between">
                            <div>
                                <span className="font-mono text-xs uppercase tracking-wider text-bed-lit block pb-3 mb-4 border-b border-ivory/20">
                                    Verified Outcomes
                                </span>
                                <ul className="space-y-3 text-sm text-ink-onDarkMuted">
                                    {study.metrics.map((metric) => (
                                        <li key={metric} className="flex items-start gap-2.5">
                                            <span className="mt-1.5 w-2 h-2 bg-bed-lit flex-shrink-0" aria-hidden="true" />
                                            <span>{metric}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <a
                                href={`/projects/${study.id}`}
                                className="mt-6 pt-3 border-t border-ivory/20 inline-flex items-center justify-between font-mono text-xs text-bed-lit hover:underline"
                            >
                                <span>ARCHITECTURE &amp; CHALLENGES</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-10 border-[1.5px] border-carbon bg-ivory-warm p-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm sm:text-base font-medium text-carbon">
                    Looking for additional AI agents, backend APIs, and hackathon builds?
                </p>
                <a
                    href="/open-source"
                    className="inline-flex items-center gap-2 bg-carbon px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors"
                >
                    <span>Explore 14 Open-Source Codebases</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
            </div>
        </PageShell>
    )
}

export default ProjectsIndexPage
