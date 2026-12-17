import { ArrowUpRight, Github } from 'lucide-react'

function RecentWork() {
    const repos = [
        {
            code: 'AD',
            name: 'AgencyDesk',
            tag: 'MULTI-TENANT',
            badgeClass: 'bg-carbon-slate text-bed-lit',
            description: 'Multi-tenant client and project management portal with isolated agency databases and role-based access control.',
            stack: 'Python · Django · PostgreSQL',
            url: 'https://github.com/AdarshaAdi5379/agencydesk',
        },
        {
            code: 'PS',
            name: 'PayStream',
            tag: '1ST PLACE AWS',
            badgeClass: 'bg-bottle text-ivory',
            description: 'Rule-driven automated payment trigger engine recognized in the Pine Labs AWS Hackathon for reliable transactional event routing.',
            stack: 'FastAPI · AWS · Python',
            url: 'https://github.com/AdarshaAdi5379/PayStream',
        },
        {
            code: 'PT',
            name: 'pdfToText',
            tag: 'OFFLINE OCR',
            badgeClass: 'bg-vermilion text-ivory',
            description: 'Fully offline OCR pipeline extracting structured text from scanned multi-page PDFs with bounding box and layout preservation.',
            stack: 'Python · Tesseract · OCR',
            url: 'https://github.com/AdarshaAdi5379/pdfToText',
        },
        {
            code: 'BC',
            name: 'bcs',
            tag: 'OPTIMIZATION',
            badgeClass: 'bg-ivory text-carbon',
            description: 'Scalable EV bus charging station scheduler optimizing queue delays, route battery constraints, and grid load thresholds.',
            stack: 'Python · Streamlit · Solver',
            url: 'https://github.com/AdarshaAdi5379/bcs',
        },
    ]

    return (
        <section id="repositories" className="relative py-20 md:py-28 border-b-[1.5px] border-carbon">
            <div className="shell">
                <div data-fluid-rule className="mb-12 md:mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-6">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none text-balance">
                        Selected Codebases
                    </h2>

                    <a
                        href="https://github.com/AdarshaAdi5379"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rake-box inline-flex items-center bg-carbon px-5 py-2.5 text-bed-lit hover:bg-carbon-slate transition-colors duration-200 border-[1.5px] border-carbon self-start md:self-auto"
                    >
                        <span className="rake-unskew tactile-inner inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                            <Github className="w-4 h-4" aria-hidden="true" />
                            <span>View All Repositories</span>
                            <ArrowUpRight className="action-arrow w-4 h-4" aria-hidden="true" />
                        </span>
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {repos.map((repo, idx) => (
                        <article
                            key={repo.name}
                            data-fluid-item
                            style={{ '--stagger': idx }}
                            className="border-[1.5px] border-carbon bg-ivory flex flex-col justify-between group"
                        >
                            <div>
                                <div className="bg-carbon text-ivory px-4 py-2.5 flex items-center justify-between border-b-[1.5px] border-carbon">
                                    <div className="flex items-center gap-2">
                                        <span className={`font-display text-xs font-bold px-2 py-0.5 ${repo.badgeClass}`}>
                                            {repo.code}
                                        </span>
                                        <span className="font-mono text-xs font-semibold tracking-wider text-ink-onDarkMuted">
                                            {repo.tag}
                                        </span>
                                    </div>
                                    <a
                                        href={repo.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${repo.name} on GitHub`}
                                        className="text-bed-lit hover:text-ivory transition-colors duration-200"
                                    >
                                        <ArrowUpRight className="action-arrow w-4 h-4" aria-hidden="true" />
                                    </a>
                                </div>

                                <div className="p-5">
                                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-carbon mb-2">
                                        <a
                                            href={repo.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-vermilion transition-colors"
                                        >
                                            {repo.name}
                                        </a>
                                    </h3>

                                    <p className="text-base leading-relaxed text-pretty text-ink-secondary">
                                        {repo.description}
                                    </p>
                                </div>
                            </div>

                            <div className="px-5 py-3 border-t border-carbon/20 bg-ivory-warm font-mono text-xs text-carbon font-medium">
                                {repo.stack}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default RecentWork
