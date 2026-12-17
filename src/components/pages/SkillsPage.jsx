import { ArrowUpRight, Cpu, Database, Server, Smartphone } from 'lucide-react'
import { CAPABILITY_PILLARS, SKILL_INVENTORY } from '../../data/portfolioData'
import PageShell from './PageShell'

const PILLAR_ICONS = {
    'CAP-01': Database,
    'CAP-02': Cpu,
    'CAP-03': Server,
    'CAP-04': Smartphone,
}

function SkillsPage() {
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Skills' }]}
            badge="Technical Capabilities"
            title="Technical Stack & Engineering Disciplines"
            subtitle="End-to-end delivery from relational database schema design and multi-tenant APIs to applied RAG AI pipelines and AWS container orchestration."
        >
            {/* 4 Engineering Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {CAPABILITY_PILLARS.map((item) => {
                    const IconComponent = PILLAR_ICONS[item.code] || Database
                    return (
                        <article key={item.code} className="border-[1.5px] border-carbon flex flex-col justify-between bg-ivory">
                            <div>
                                <div className="bg-carbon text-ivory px-6 py-3.5 flex items-center justify-between border-b-[1.5px] border-carbon">
                                    <div className="flex items-center gap-3">
                                        <span className={`font-mono text-xs font-bold px-2 py-0.5 ${item.chipClass}`}>
                                            {item.code}
                                        </span>
                                        <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-ivory">
                                            {item.title}
                                        </h2>
                                    </div>
                                    <IconComponent className="w-4 h-4 text-bed-lit flex-shrink-0" aria-hidden="true" />
                                </div>

                                <p className="p-6 text-base text-ink-secondary leading-relaxed">
                                    {item.description}
                                </p>
                            </div>

                            <div className="px-6 pb-6 pt-4 border-t border-carbon/20 space-y-4">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs text-carbon">
                                    {item.skills.map((skill) => (
                                        <li key={skill} className="flex items-start gap-2">
                                            <span className="mt-1.5 w-1.5 h-1.5 bg-vermilion flex-shrink-0" aria-hidden="true" />
                                            <span>{skill}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-3 border-t border-carbon/15 flex items-center justify-between font-mono text-xs">
                                    <span className="text-ink-muted">PRODUCTION PROOF:</span>
                                    <a href={item.proofPath} className="inline-flex items-center gap-1 font-semibold text-carbon hover:text-vermilion underline">
                                        <span>{item.proofLabel}</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    )
                })}
            </div>

            {/* Complete 6-Category Stack Inventory */}
            <section className="border-[1.5px] border-carbon bg-ivory-warm p-6 sm:p-8">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-carbon pb-4 mb-6 border-b-[1.5px] border-carbon">
                    Complete Verified Stack Inventory
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILL_INVENTORY.map((group) => (
                        <div key={group.category} className="border-[1.5px] border-carbon bg-ivory p-5">
                            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion pb-2.5 mb-3 border-b border-carbon/20">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-1.5">
                                {group.items.map((skill) => (
                                    <span key={skill} className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </PageShell>
    )
}

export default SkillsPage
