import { ArrowUpRight, Award, BookOpen, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { PERSON_IDENTITY } from '../../config/seo'
import { EXPERIENCE_ROLES } from '../../data/portfolioData'
import PageShell from './PageShell'

function ExperiencePage() {
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Experience' }]}
            badge="Career & Credentials"
            title="Production Track Record"
            subtitle="Verified full-time engineering experience, B.E. Computer Science & Engineering foundation, hackathon award, and published medical AI research."
        >
            <div className="space-y-8 mb-10">
                {EXPERIENCE_ROLES.map((item) => (
                    <article key={item.company} className="border-[1.5px] border-carbon">
                        <div className="bg-carbon text-ivory px-6 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                            <div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ivory">
                                        {item.role}
                                    </h2>
                                    <span className={`font-display text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 ${item.badgeClass}`}>
                                        {item.type}
                                    </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-ink-onDarkMuted">
                                    <span className="font-semibold text-bed-lit">{item.company}</span>
                                    <span className="text-ivory/30">·</span>
                                    <span className="inline-flex items-center gap-1 font-mono text-xs">
                                        <MapPin className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                                        <span>{item.location}</span>
                                    </span>
                                </div>
                            </div>

                            <div className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-bed-lit border border-ivory/25 px-3 py-1.5 self-start md:self-auto">
                                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{item.period}</span>
                            </div>
                        </div>

                        <div className="bg-ivory p-6 sm:p-8">
                            <ul className="space-y-3 mb-6">
                                {item.highlights.map((point) => (
                                    <li key={point} className="flex items-start gap-2.5 text-base text-ink-secondary leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-bottle mt-1 flex-shrink-0" aria-hidden="true" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4 border-t border-carbon/20 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-semibold uppercase text-ink-muted mr-2">
                                        Stack:
                                    </span>
                                    {item.tech.map((t) => (
                                        <span key={t} className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {item.caseStudyPath && (
                                    <a
                                        href={item.caseStudyPath}
                                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-carbon hover:text-vermilion underline"
                                    >
                                        <span>Related Case Study</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Awards, Publication & Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="border-[1.5px] border-carbon bg-ivory p-6 sm:p-8">
                    <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-tight text-carbon pb-3 mb-4 border-b border-carbon/20">
                        <Award className="w-5 h-5 text-vermilion" aria-hidden="true" />
                        <span>Awards &amp; Publication</span>
                    </h2>
                    <ul className="space-y-3 text-sm sm:text-base text-ink-secondary">
                        {PERSON_IDENTITY.achievements.map((ach) => (
                            <li key={ach} className="flex items-start gap-2.5">
                                <span className="mt-2 h-2 w-2 bg-vermilion flex-shrink-0" aria-hidden="true" />
                                <span>{ach}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="border-[1.5px] border-carbon bg-ivory p-6 sm:p-8">
                    <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-tight text-carbon pb-3 mb-4 border-b border-carbon/20">
                        <BookOpen className="w-5 h-5 text-bottle" aria-hidden="true" />
                        <span>Verified Certifications</span>
                    </h2>
                    <ul className="space-y-3 text-sm sm:text-base text-ink-secondary">
                        {PERSON_IDENTITY.certifications.map((cert) => (
                            <li key={cert} className="flex items-start gap-2.5">
                                <span className="mt-2 h-2 w-2 bg-bottle flex-shrink-0" aria-hidden="true" />
                                <span>{cert}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </PageShell>
    )
}

export default ExperiencePage
