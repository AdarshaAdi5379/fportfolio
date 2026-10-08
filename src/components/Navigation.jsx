import { useEffect, useState } from 'react'

function Navigation() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && mobileOpen) {
                setMobileOpen(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [mobileOpen])

    const navLinks = [
        { label: 'ABOUT', href: '#about' },
        { label: 'EXPERIENCE', href: '#experience' },
        { label: 'SERVICES', href: '#services' },
        { label: 'PROJECTS', href: '#projects' },
        { label: 'CONTACT', href: '#contact' },
    ]

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${
                scrolled ? 'border-b border-editorial-border py-4 shadow-[0_1px_0_0_rgba(0,0,0,0.03)]' : 'py-6 md:py-8'
            }`}
        >
            <nav className="editorial-container flex items-center justify-between" aria-label="Main navigation">
                {/* Left: Quick Contact Metadata (Desktop) */}
                <div className="hidden lg:flex items-center gap-10 text-xs">
                    <a
                        href="#hero"
                        className="text-editorial-text font-medium tracking-tight text-sm hover:opacity-70 transition-opacity"
                    >
                        ADARSHA K K
                    </a>
                    <div className="h-3 w-px bg-editorial-border" aria-hidden="true" />
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-editorial text-editorial-muted">WRITE ME</span>
                        <a
                            href="mailto:adarshakk1234@gmail.com"
                            className="text-editorial-text hover:text-editorial-muted transition-colors font-normal lowercase tracking-normal text-xs"
                        >
                            adarshakk1234@gmail.com
                        </a>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-editorial text-editorial-muted">CALL ME</span>
                        <a
                            href="tel:+918050790981"
                            className="text-editorial-text hover:text-editorial-muted transition-colors font-normal tracking-normal text-xs"
                        >
                            +91 8050790981
                        </a>
                    </div>
                </div>

                {/* Mobile / Tablet Brand */}
                <div className="lg:hidden flex items-center">
                    <a
                        href="#hero"
                        className="text-editorial-text font-medium text-sm tracking-tight"
                    >
                        ADARSHA K K
                    </a>
                </div>

                {/* Right: Section Navigation (Desktop) */}
                <div className="hidden md:flex items-center gap-7 lg:gap-9">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-[11px] uppercase tracking-editorial text-editorial-text/90 hover:text-editorial-text relative py-1 transition-colors group"
                        >
                            <span>{link.label}</span>
                            <span className="absolute left-0 bottom-0 w-0 h-px bg-editorial-text transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                    <a
                        href="/Adarsha_KK_Dev.pdf"
                        download
                        className="text-[11px] uppercase tracking-editorial text-editorial-text border border-editorial-border hover:border-editorial-text px-3 py-1.5 transition-colors"
                    >
                        RESUME
                    </a>
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="md:hidden text-[11px] uppercase tracking-editorial text-editorial-text py-2 px-3 border border-editorial-border focus:outline-none"
                    aria-expanded={mobileOpen}
                    aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                >
                    {mobileOpen ? 'CLOSE' : 'MENU'}
                </button>
            </nav>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
                <div className="md:hidden border-t border-editorial-border bg-white px-6 py-8 animate-fadeIn">
                    <div className="flex flex-col gap-5">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-xs uppercase tracking-editorial text-editorial-text py-1 border-b border-editorial-border/40"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="/Adarsha_KK_Dev.pdf"
                            download
                            onClick={() => setMobileOpen(false)}
                            className="text-xs uppercase tracking-editorial text-editorial-text py-1 border-b border-editorial-border/40"
                        >
                            DOWNLOAD RESUME
                        </a>
                    </div>

                    <div className="mt-8 pt-6 border-t border-editorial-border space-y-3 text-xs">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted mb-0.5">WRITE ME</span>
                            <a href="mailto:adarshakk1234@gmail.com" className="text-editorial-text">adarshakk1234@gmail.com</a>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted mb-0.5">CALL ME</span>
                            <a href="tel:+918050790981" className="text-editorial-text">+91 8050790981</a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navigation
