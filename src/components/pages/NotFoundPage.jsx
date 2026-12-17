import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import PageShell from './PageShell'

function NotFoundPage() {
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: '404' }]}
            badge="HTTP 404 · Not Found"
            title="Route Not Found"
            subtitle="This page could not be found. Explore the portfolio below."
        >
            <div className="border-[1.5px] border-carbon bg-ivory p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
                <a
                    href="/"
                    className="inline-flex items-center gap-2 bg-carbon px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Return to Homepage</span>
                </a>

                <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
                    <a href="/projects" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Projects</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/experience" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Experience</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/skills" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Skills</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/open-source" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Open Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/contact" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Contact</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </PageShell>
    )
}

export default NotFoundPage
