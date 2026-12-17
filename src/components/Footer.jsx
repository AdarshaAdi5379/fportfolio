import { ArrowUp, ArrowUpRight } from 'lucide-react'

function Footer({ overview, onOpenStory, onOpenInspector, onOpenAssistant }) {
    const currentYear = new Date().getFullYear()

    const navLinks = [
        { label: 'Work', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'Codebases', href: '#repositories' },
        { label: 'Contact', href: '#contact' },
    ]

    return (
        <footer className="relative border-t-[1.5px] border-carbon bg-carbon text-ivory pt-14 pb-28 md:pt-20 md:pb-32">
            <div className="shell">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-ivory/20">
                    {/* Brand Column */}
                    <div className="md:col-span-6">
                        <div className="inline-flex flex-col border-[1.5px] border-bed-lit px-3 py-1 mb-4">
                            <span className="font-display font-extrabold text-xl leading-none uppercase text-bed-lit">
                                Adarsha K K
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-onDarkMuted">
                                Bengaluru · India
                            </span>
                        </div>
                        <p className="max-w-md text-sm text-ink-onDarkMuted leading-relaxed">
                            Crafting maintainable web platforms, container infrastructure, and practical AI systems built to hold under real production load.
                        </p>
                        <nav aria-label="Portfolio pages" className="flex flex-wrap gap-4 mt-5 text-sm text-bed-lit underline">
                            <a href="/services">Services</a>
                            <a href="/projects">All case studies</a>
                            <a href="/contact">Contact details</a>
                            <a href="/story">3D archive</a>
                        </nav>
                    </div>

                    {/* Navigation Column */}
                    <div className="md:col-span-3">
                        <span className="font-display text-sm font-bold uppercase tracking-wider text-bed-lit block mb-3">
                            Schedule Index
                        </span>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={overview ? link.href : '/' + link.href}
                                        className="text-sm text-ink-onDarkMuted hover:text-bed-lit transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect Column */}
                    <div className="md:col-span-3">
                        <span className="font-display text-sm font-bold uppercase tracking-wider text-bed-lit block mb-3">
                            Direct Links
                        </span>
                        <ul className="space-y-2 font-mono text-xs text-ink-onDarkMuted">
                            <li>
                                <a
                                    href="https://scritur.space"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 hover:text-bed-lit transition-colors"
                                >
                                    <span>scritur.space</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://linkedin.com/in/adarshakk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 hover:text-bed-lit transition-colors"
                                >
                                    <span>LinkedIn</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/AdarshaAdi5379"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 hover:text-bed-lit transition-colors"
                                >
                                    <span>GitHub</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:adarshakk1234@gmail.com"
                                    className="hover:text-bed-lit transition-colors"
                                >
                                    adarshakk1234@gmail.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+918050790981"
                                    className="hover:text-bed-lit transition-colors tabular-nums"
                                >
                                    +91 8050790981
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-onDarkMuted">
                    <p suppressHydrationWarning>© {currentYear} Adarsha K K · React, Vite &amp; Tailwind CSS.</p>

                    <div className="flex items-center gap-5">
                        <button
                            type="button"
                            onClick={() => onOpenAssistant?.()}
                            className="hover:text-bed-lit transition-colors cursor-pointer"
                        >
                            Ask AI
                        </button>
                        <button
                            type="button"
                            onClick={() => onOpenInspector?.()}
                            className="hover:text-bed-lit transition-colors cursor-pointer"
                        >
                            Telemetry
                        </button>
                        <button
                            type="button"
                            onClick={() => onOpenStory?.()}
                            className="hover:text-bed-lit transition-colors cursor-pointer"
                        >
                            3D Archive
                        </button>
                        <a href={overview ? '#hero' : '/'} className="inline-flex items-center gap-1 text-bed-lit hover:underline group">
                            <span>Back to Top</span>
                            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 [transition-timing-function:var(--ease-fluid)] group-hover:-translate-y-0.5" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
