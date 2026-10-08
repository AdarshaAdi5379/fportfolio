function Results() {
    const metrics = [
        {
            value: '120+',
            label: 'ORDERS PROCESSED',
            context: 'Processed via Royal Epic eCommerce platform & Razorpay gateway.',
        },
        {
            value: '50+',
            label: 'PROJECTS HOSTED',
            context: 'Managed on HOST platform across 70+ Docker & AWS EC2 containers.',
        },
        {
            value: '22',
            label: 'ERP ADMIN MODULES',
            context: 'Built custom business operations platform, cutting manual work by ~40%.',
        },
        {
            value: '20+',
            label: 'ACTIVE AI PLATFORM USERS',
            context: 'Users learning with Scritur (scritur.space) RAG AI tutor engine.',
        },
    ]

    return (
        <section
            id="results"
            className="py-24 md:py-36 bg-editorial-surface border-b border-editorial-border"
        >
            <div className="editorial-container">
                {/* Section Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
                    <div className="lg:col-span-5">
                        <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            MEASURABLE IMPACT
                        </span>
                        <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                            Selected Results
                        </h2>
                    </div>
                    <div className="lg:col-span-7 flex items-end">
                        <p className="text-base md:text-lg text-editorial-muted font-normal leading-relaxed max-w-xl">
                            Real metrics achieved across production deployments, client systems,
                            and platform engineering projects.
                        </p>
                    </div>
                </div>

                {/* Editorial Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pt-12 border-t border-editorial-border">
                    {metrics.map((metric, idx) => (
                        <div key={idx} className="flex flex-col justify-between">
                            <div>
                                <span className="text-5xl md:text-6xl font-light text-editorial-text tracking-tight block mb-3 font-sans">
                                    {metric.value}
                                </span>
                                <h3 className="text-xs uppercase tracking-editorial text-editorial-text font-medium mb-2">
                                    {metric.label}
                                </h3>
                                <p className="text-sm text-editorial-muted leading-relaxed font-normal">
                                    {metric.context}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Results
