import { ArrowUpRight, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { EXPERIENCE_ROLES } from '../data/portfolioData'

function Experience() {
    const roles = EXPERIENCE_ROLES

    return (
        <section id="experience" className="relative py-20 md:py-28 border-b-[1.5px] border-carbon">
            <div className="shell">
                <div data-fluid-rule className="mb-12 md:mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-6">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none text-balance">
                        Production Track Record
                    </h2>
                    <div className="max-w-md text-base text-ink-secondary font-medium leading-relaxed text-pretty">
                        <p>Demonstrated ownership delivering commercial storefronts, internal ERPs, and cloud container infrastructure.</p>
                        <a href="/experience" className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-carbon hover:text-vermilion underline">
                            <span>Full Track Record &amp; Credentials</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                {/* Role Timetable Plates */}
                <div className="space-y-8">
                    {roles.map((item, idx) => (
                        <article
                            key={item.company}
                            data-fluid-item
                            style={{ '--stagger': idx }}
                            className="border-[1.5px] border-carbon"
                        >
                            {/* Carbon Header Bar */}
                            <div className="bg-carbon text-ivory px-6 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                                <div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ivory">
                                            {item.role}
                                        </h3>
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

                            {/* Opaque Bible Ivory Body */}
                            <div className="bg-ivory p-6 sm:p-8">
                                <ul className="space-y-3 mb-6">
                                    {item.highlights.map((point, pIdx) => (
                                        <li key={pIdx} className="flex items-start gap-2.5 text-base text-ink-secondary leading-relaxed text-pretty">
                                            <CheckCircle2 className="w-4 h-4 text-bottle mt-1 flex-shrink-0" aria-hidden="true" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-4 border-t border-carbon/20 flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-semibold uppercase text-ink-muted mr-2">
                                        Stack:
                                    </span>
                                    {item.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
