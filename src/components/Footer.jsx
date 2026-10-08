function Footer() {
    const currentYear = new Date().getFullYear()

    const navLinks = [
        { label: 'ABOUT', href: '#about' },
        { label: 'EXPERIENCE', href: '#experience' },
        { label: 'SERVICES', href: '#services' },
        { label: 'PROJECTS', href: '#projects' },
        { label: 'CONTACT', href: '#contact' },
    ]

    return (
        <footer className="py-16 md:py-24 bg-editorial-surface border-t border-editorial-border">
            <div className="editorial-container">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-editorial-border/60">
                    {/* Brand Column (6 Cols) */}
                    <div className="md:col-span-6">
                        <h2 className="text-xl font-light tracking-tight text-editorial-text mb-2 uppercase">
                            Adarsha K K
                        </h2>
                        <p className="text-xs uppercase tracking-editorial text-editorial-muted font-medium mb-4">
                            Full Stack | AI Engineer • Bengaluru, India
                        </p>
                        <p className="text-sm text-editorial-muted max-w-md font-normal leading-relaxed">
                            Software Engineer with hands-on experience building and deploying full stack web applications and AI-powered products.
                        </p>
                    </div>

                    {/* Navigation Links Column (3 Cols) */}
                    <div className="md:col-span-3">
                        <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            NAVIGATION
                        </span>
                        <ul className="space-y-2.5">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-xs uppercase tracking-editorial text-editorial-text hover:text-editorial-muted transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links & Connect Column (3 Cols) */}
                    <div className="md:col-span-3">
                        <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                            CONNECT
                        </span>
                        <ul className="space-y-2.5 text-xs uppercase tracking-editorial text-editorial-text">
                            <li>
                                <a
                                    href="https://scritur.space"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-editorial-muted transition-colors font-medium"
                                >
                                    scritur.space ↗
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://linkedin.com/in/adarshakk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-editorial-muted transition-colors"
                                >
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/AdarshaAdi5379"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-editorial-muted transition-colors"
                                >
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:adarshakk1234@gmail.com"
                                    className="hover:text-editorial-muted transition-colors"
                                >
                                    Email
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/Adarsha_KK_Dev.pdf"
                                    download
                                    className="hover:text-editorial-muted transition-colors"
                                >
                                    Resume (PDF)
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-editorial-muted font-normal">
                    <p>© {currentYear} Adarsha K K. All rights reserved.</p>
                    <p className="text-[11px] uppercase tracking-editorial">
                        DESIGNED WITH EDITORIAL RESTRAINT
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
