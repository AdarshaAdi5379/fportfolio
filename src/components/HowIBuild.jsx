function HowIBuild() {
    const pillars = [
        {
            phase: '01',
            title: 'Architecture & Specifications',
            detail: 'Mapping data models, API contracts, security constraints, and selecting pragmatic tech stacks before writing production code.',
        },
        {
            phase: '02',
            title: 'Iterative Development',
            detail: 'Rapid, component-driven implementation with clean separation of concerns, strict type awareness, and testable modules.',
        },
        {
            phase: '03',
            title: 'Cloud & Automated Deployment',
            detail: 'Containerizing services with Docker, configuring CI/CD workflows, securing environment secrets, and provisioning AWS resources.',
        },
        {
            phase: '04',
            title: 'Monitoring & Scaling',
            detail: 'Observability setup, database index optimization, real-world stress testing, and ongoing performance refinement.',
        },
    ]

    return (
        <section
            id="how-i-build"
            className="py-24 md:py-36 bg-editorial-surface border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Section Header */}
                <div className="max-w-3xl mb-16 md:mb-20">
                    <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                        HOW I BUILD
                    </span>
                    <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight mb-6">
                        From idea to production
                    </h2>
                    <p className="text-base md:text-lg text-editorial-muted font-normal leading-relaxed">
                        I take complete ownership across product development, backend systems,
                        AI integrations, cloud deployment, and ongoing improvements.
                    </p>
                </div>

                {/* 4-Pillar Editorial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-editorial-border">
                    {pillars.map((pillar) => (
                        <div key={pillar.phase} className="flex flex-col justify-between">
                            <div>
                                <span className="font-mono text-xs text-editorial-muted block mb-4">
                                    {pillar.phase} / STAGE
                                </span>
                                <h3 className="text-lg font-medium text-editorial-text tracking-tight mb-3">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-editorial-muted leading-relaxed font-normal">
                                    {pillar.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowIBuild
