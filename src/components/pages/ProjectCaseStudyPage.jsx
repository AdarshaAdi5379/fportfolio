import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, ExternalLink, Github } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { CASE_STUDIES } from '../../data/portfolioData'
import PageShell from './PageShell'

function ProjectCaseStudyPage({ projectId }) {
    const idx = CASE_STUDIES.findIndex((p) => p.id === projectId)
    const study = idx >= 0 ? CASE_STUDIES[idx] : CASE_STUDIES[0]
    const prevStudy = idx > 0 ? CASE_STUDIES[idx - 1] : null
    const nextStudy = idx >= 0 && idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null

    return (
        <PageShell
            breadcrumbs={[
                { label: 'Home', href: '/' },
                { label: 'Projects', href: '/projects' },
                { label: study.shortName },
            ]}
            badge={`${study.code} · ${study.status} · ${study.year}`}
            title={study.title}
            subtitle={study.tagline}
            backHref="/projects"
            backLabel="All Case Studies"
        >
            {/* Primary Links & Scale Bar */}
            <div className="mb-8 border-[1.5px] border-carbon bg-carbon text-ivory p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                    <span className={`font-display font-bold uppercase tracking-wider px-2.5 py-1 ${study.badgeClass}`}>
                        {study.scale}
                    </span>
                    <span className="text-ink-onDarkMuted">{study.summary}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    {study.links.live && (
                        <a
                            href={study.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-bottle px-4 py-2 font-display text-sm font-bold uppercase tracking-wider text-ivory hover:bg-bottle-dark transition-colors border border-ivory/25"
                        >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Visit Live Platform</span>
                        </a>
                    )}
                    {study.links.github && (
                        <a
                            href={study.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-ivory px-4 py-2 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                        >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>View Repository</span>
                        </a>
                    )}
                </div>
            </div>

            {/* Problem / Solution / Personal Contribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <section className="border-[1.5px] border-carbon bg-ivory p-6">
                    <h2 className="font-display text-xl font-bold uppercase tracking-wide text-carbon pb-3 mb-3 border-b border-carbon/20">
                        Problem Statement
                    </h2>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {study.problem}
                    </p>
                </section>

                <section className="border-[1.5px] border-carbon bg-ivory p-6">
                    <h2 className="font-display text-xl font-bold uppercase tracking-wide text-carbon pb-3 mb-3 border-b border-carbon/20">
                        Engineered Solution
                    </h2>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {study.solution}
                    </p>
                </section>

                <section className="border-[1.5px] border-carbon bg-ivory-warm p-6">
                    <h2 className="font-display text-xl font-bold uppercase tracking-wide text-carbon pb-3 mb-3 border-b border-carbon/20">
                        Personal Ownership
                    </h2>
                    <p className="text-sm sm:text-base text-carbon font-medium leading-relaxed">
                        {study.contribution}
                    </p>
                </section>
            </div>

            {/* Architecture Pipeline & Outcomes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
                <section className="lg:col-span-7 border-[1.5px] border-carbon bg-carbon text-ivory p-6 sm:p-8">
                    <div className="flex items-center justify-between pb-3 mb-5 border-b border-ivory/20">
                        <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wider text-bed-lit">
                            <Cpu className="w-4 h-4" aria-hidden="true" />
                            <span>System Architecture Pipeline</span>
                        </h2>
                        <span className="font-mono text-xs text-ink-onDarkMuted tabular-nums">
                            {study.architectureFlow.length} STAGES
                        </span>
                    </div>

                    <div className="divide-y divide-ivory/15">
                        {study.architectureFlow.map((stage, sIdx) => (
                            <div key={stage.step} className="py-4 first:pt-0 last:pb-0">
                                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-bed-lit mb-1 tabular-nums">
                                    0{sIdx + 1}. {stage.step}
                                </h3>
                                <p className="text-sm sm:text-base text-ink-onDarkMuted leading-relaxed">
                                    {stage.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="lg:col-span-5 border-[1.5px] border-carbon bg-ivory p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                        <h2 className="font-display text-xl font-bold uppercase tracking-wide text-carbon pb-3 mb-4 border-b border-carbon/20">
                            Verified Outcomes
                        </h2>
                        <ul className="space-y-3 text-sm sm:text-base text-carbon font-medium">
                            {study.metrics.map((metric) => (
                                <li key={metric} className="flex items-start gap-2.5">
                                    <span className="mt-1.5 h-2 w-2 bg-bottle flex-shrink-0" aria-hidden="true" />
                                    <span>{metric}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted font-semibold mb-2.5">
                            Technology Stack
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                            {study.tech.map((t) => (
                                <span key={t} className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-1 text-carbon">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            {/* Technical Challenges */}
            <section className="border-[1.5px] border-carbon bg-ivory p-6 sm:p-8 mb-8">
                <h2 className="font-display text-xl font-bold uppercase tracking-wide text-carbon pb-3 mb-4 border-b border-carbon/20">
                    Engineering Challenges &amp; Decisions
                </h2>
                <ul className="space-y-3 text-sm sm:text-base text-ink-secondary">
                    {study.challenges.map((challenge) => (
                        <li key={challenge} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-bottle mt-1 flex-shrink-0" aria-hidden="true" />
                            <span className="leading-relaxed">{challenge}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {SERVICES.some(item => item.projects.includes(projectId)) && (
                <nav aria-label="Related services" className="flex flex-wrap gap-4 my-6">
                    <strong>Related services</strong>
                    {SERVICES.filter(item => item.projects.includes(projectId)).map(item => (
                        <a className="underline" key={item.slug} href={`/services/${item.slug}`}>{item.title}</a>
                    ))}
                </nav>
            )}
            <nav aria-label="Adjacent case studies" className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-[1.5px] border-carbon">
                {prevStudy ? (
                    <a
                        href={`/projects/${prevStudy.id}`}
                        className="inline-flex items-center gap-2 border-[1.5px] border-carbon bg-ivory px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Previous: {prevStudy.shortName}</span>
                    </a>
                ) : (
                    <a
                        href="/projects"
                        className="inline-flex items-center gap-2 border-[1.5px] border-carbon bg-ivory px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>All Projects</span>
                    </a>
                )}

                {nextStudy ? (
                    <a
                        href={`/projects/${nextStudy.id}`}
                        className="inline-flex items-center gap-2 border-[1.5px] border-carbon bg-carbon px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors"
                    >
                        <span>Next: {nextStudy.shortName}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                ) : (
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 border-[1.5px] border-carbon bg-carbon px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors"
                    >
                        <span>Discuss A Build / Role</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                )}
            </nav>
        </PageShell>
    )
}

export default ProjectCaseStudyPage
