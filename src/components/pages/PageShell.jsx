import { ArrowLeft, ChevronRight } from 'lucide-react'

function PageShell({ breadcrumbs = [], badge, title, subtitle, backHref = '/', backLabel = 'Back to Overview', children }) {
    return (
        <div className="py-12 sm:py-16 md:py-20 border-b-[1.5px] border-carbon">
            <div className="shell">
                {/* Breadcrumb & Back Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 border-b-[1.5px] border-carbon">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-carbon">
                        {breadcrumbs.map((crumb, idx) => {
                            const isLast = idx === breadcrumbs.length - 1
                            return (
                                <span key={crumb.label} className="inline-flex items-center gap-1.5">
                                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />}
                                    {crumb.href && !isLast ? (
                                        <a href={crumb.href} className="hover:text-vermilion underline underline-offset-4">
                                            {crumb.label}
                                        </a>
                                    ) : (
                                        <span aria-current={isLast ? 'page' : undefined} className="font-semibold text-vermilion">
                                            {crumb.label}
                                        </span>
                                    )}
                                </span>
                            )
                        })}
                    </nav>

                    <a
                        href={backHref}
                        className="inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-ivory px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{backLabel}</span>
                    </a>
                </div>

                {/* Page Heading */}
                <header className="mb-10 md:mb-12 border-b-[1.5px] border-carbon pb-6">
                    {badge && (
                        <span className="inline-block mb-3 bg-carbon text-bed-lit font-mono text-xs font-semibold uppercase tracking-wider px-2.5 py-1">
                            {badge}
                        </span>
                    )}
                    <h1 className="font-display font-extrabold uppercase text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.94] tracking-[-0.02em] text-carbon text-balance">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-4 max-w-3xl text-base sm:text-lg text-ink-secondary font-medium leading-relaxed text-pretty">
                            {subtitle}
                        </p>
                    )}
                </header>

                {children}
            </div>
        </div>
    )
}

export default PageShell
