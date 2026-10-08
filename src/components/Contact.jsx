import { ArrowUpRight, Mail, Phone } from 'lucide-react'

function Contact() {
    return (
        <section
            id="contact"
            className="py-24 md:py-40 bg-editorial-bg border-b border-editorial-border"
        >
            <div className="editorial-container">
                <div className="max-w-4xl">
                    {/* Section Label */}
                    <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-6">
                        START A CONVERSATION
                    </span>

                    {/* Prominent Editorial Headline */}
                    <h2 className="text-section-fluid font-light text-editorial-text leading-[1.04] tracking-tight mb-8">
                        Hire Me for Your Project
                    </h2>

                    {/* Narrative Description */}
                    <p className="text-lg md:text-xl text-editorial-muted font-normal leading-relaxed mb-16 max-w-2xl">
                        I’m available for freelance, contract, and full time opportunities.
                        If you’re looking for a developer who can take ownership and ship
                        production ready systems, let’s talk.
                    </p>
                </div>

                {/* Large Editorial Contact Channels */}
                <div className="divide-y divide-editorial-border border-t border-b border-editorial-border max-w-5xl">
                    {/* Channel 1: Write Me */}
                    <div className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-3">
                            <span className="text-xs uppercase tracking-editorial text-editorial-muted font-medium">
                                WRITE ME
                            </span>
                        </div>
                        <div className="lg:col-span-7">
                            <a
                                href="mailto:adarshakk1234@gmail.com"
                                className="text-2xl md:text-4xl font-light text-editorial-text hover:text-editorial-muted transition-colors tracking-tight break-all"
                            >
                                adarshakk1234@gmail.com
                            </a>
                        </div>
                        <div className="lg:col-span-2 flex lg:justify-end">
                            <a
                                href="mailto:adarshakk1234@gmail.com"
                                className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial font-medium text-editorial-text bg-editorial-accent hover:bg-editorial-accent-hover px-5 py-3 transition-colors"
                            >
                                <span>Email</span>
                                <Mail className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>

                    {/* Channel 2: Call Me */}
                    <div className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-3">
                            <span className="text-xs uppercase tracking-editorial text-editorial-muted font-medium">
                                CALL ME
                            </span>
                        </div>
                        <div className="lg:col-span-7">
                            <a
                                href="tel:+918050790981"
                                className="text-2xl md:text-4xl font-light text-editorial-text hover:text-editorial-muted transition-colors tracking-tight"
                            >
                                +91 8050790981
                            </a>
                        </div>
                        <div className="lg:col-span-2 flex lg:justify-end">
                            <a
                                href="tel:+918050790981"
                                className="inline-flex items-center gap-2 text-xs uppercase tracking-editorial font-medium text-editorial-text border border-editorial-border hover:border-editorial-text px-5 py-3 transition-colors"
                            >
                                <span>Call</span>
                                <Phone className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>

                    {/* Channel 3: Social & Profiles */}
                    <div className="py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-3">
                            <span className="text-xs uppercase tracking-editorial text-editorial-muted font-medium">
                                FIND ME
                            </span>
                            <span className="block text-[11px] text-editorial-muted mt-1">Bengaluru, India</span>
                        </div>
                        <div className="lg:col-span-9 flex flex-wrap items-center gap-6 md:gap-10">
                            <a
                                href="https://scritur.space"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 text-xl md:text-2xl font-light text-editorial-text hover:text-editorial-muted transition-colors"
                            >
                                <span>scritur.space</span>
                                <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-editorial-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>

                            <a
                                href="https://linkedin.com/in/adarshakk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 text-xl md:text-2xl font-light text-editorial-text hover:text-editorial-muted transition-colors"
                            >
                                <span>LinkedIn</span>
                                <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-editorial-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>

                            <a
                                href="https://github.com/AdarshaAdi5379"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 text-xl md:text-2xl font-light text-editorial-text hover:text-editorial-muted transition-colors"
                            >
                                <span>GitHub</span>
                                <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-editorial-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>

                            <a
                                href="/Adarsha_KK_Dev.pdf"
                                download
                                className="group inline-flex items-center gap-2 text-xl md:text-2xl font-light text-editorial-text hover:text-editorial-muted transition-colors"
                            >
                                <span>Resume</span>
                                <ArrowUpRight className="w-5 h-5 text-editorial-muted group-hover:text-editorial-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
