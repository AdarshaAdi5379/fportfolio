import { useEffect, useState } from 'react'
import { FileDown, Menu, X } from 'lucide-react'

const NAV_LINKS = [
    { id: 'projects', label: 'Work', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
    { id: 'repositories', label: 'Codebases', href: '#repositories' },
    { id: 'contact', label: 'Contact', href: '#contact' },
]

function Navigation({ onOpenStory }) {
    const [open, setOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        const onScroll = () => {
            const scrollPos = window.scrollY + window.innerHeight * 0.35
            let current = ''
            for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
                const el = document.getElementById(NAV_LINKS[i].id)
                if (el && el.offsetTop <= scrollPos) {
                    current = NAV_LINKS[i].id
                    break
                }
            }
            setActiveSection(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!open) return undefined
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [open])

    return (
        <>
            <header className="sticky top-0 z-50 border-b-[1.5px] border-carbon bg-bed">
                <nav
                    aria-label="Primary navigation"
                    className="shell h-16 sm:h-[72px] flex items-center justify-between gap-4"
                >
                    {/* Boxed Timetable Brand Plate */}
                    <a
                        href="#hero"
                        className="inline-flex flex-col border-[1.5px] border-carbon px-3 py-1 bg-bed hover:bg-ivory transition-colors"
                    >
                        <span className="font-display font-extrabold text-lg sm:text-xl leading-none tracking-tight uppercase text-carbon">
                            Adarsha K K
                        </span>
                        <span className="font-mono text-[10px] leading-tight uppercase tracking-wider text-ink-secondary">
                            Full-Stack &amp; Systems
                        </span>
                    </a>

                    {/* Desktop Raked Timetable Tabs */}
                    <div className="hidden md:flex items-center">
                        {NAV_LINKS.map((link, idx) => {
                            const isActive = activeSection === link.id
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    aria-current={isActive ? 'location' : undefined}
                                    className={`rake-box ${idx > 0 ? '-ml-[1.5px]' : ''} border-[1.5px] border-carbon px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                                        isActive
                                            ? 'bg-carbon text-bed-lit z-10'
                                            : 'bg-bed text-carbon hover:bg-ivory'
                                    }`}
                                >
                                    <span className="rake-unskew block">{link.label}</span>
                                </a>
                            )
                        })}
                    </div>

                    {/* Right Utility Actions */}
                    <div className="flex items-center gap-2.5">
                        <a
                            href="/Adarsha_.pdf"
                            download
                            className="hidden sm:inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-ivory px-3.5 py-2 font-display text-sm font-bold uppercase tracking-wider text-carbon hover:bg-ivory-warm transition-colors"
                        >
                            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Resume</span>
                        </a>

                        <a
                            href="#contact"
                            className="hidden sm:inline-flex rake-box border-[1.5px] border-carbon bg-carbon px-4 py-2 font-display text-sm font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors"
                        >
                            <span className="rake-unskew block">Hire / Contract</span>
                        </a>

                        <button
                            type="button"
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            className="w-11 h-11 flex items-center justify-center border-[1.5px] border-carbon bg-ivory text-carbon md:hidden hover:bg-ivory-warm transition-colors cursor-pointer"
                            aria-label={open ? 'Close Menu' : 'Open Menu'}
                        >
                            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Drawer */}
            {open && (
                <div className="fixed inset-0 z-40 bg-carbon text-ivory md:hidden flex flex-col justify-center px-6 pt-16">
                    <div className="space-y-3 max-w-sm mx-auto w-full">
                        {NAV_LINKS.map((link, idx) => {
                            const isActive = activeSection === link.id
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    aria-current={isActive ? 'location' : undefined}
                                    onClick={() => setOpen(false)}
                                    className={`flex items-center justify-between py-3 px-4 border-[1.5px] transition-colors font-display text-2xl font-bold uppercase tracking-wide ${
                                        isActive
                                            ? 'border-bed-lit bg-bed text-carbon'
                                            : 'border-ivory/25 text-ivory hover:border-bed-lit'
                                    }`}
                                >
                                    <span>{link.label}</span>
                                    <span className="font-mono text-xs tabular-nums">0{idx + 1}</span>
                                </a>
                            )
                        })}

                        <div className="pt-4 grid grid-cols-1 gap-3">
                            <a
                                href="/Adarsha_.pdf"
                                download
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center justify-center gap-2 w-full bg-bed py-3.5 font-display text-base font-bold uppercase tracking-wider text-carbon hover:bg-bed-lit transition-colors"
                            >
                                <FileDown className="w-4 h-4" aria-hidden="true" />
                                <span>Download Resume (PDF)</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => {
                                    setOpen(false)
                                    onOpenStory?.()
                                }}
                                className="inline-flex items-center justify-center gap-2 w-full border-[1.5px] border-ivory/40 py-3 font-display text-base font-bold uppercase tracking-wider text-ivory hover:border-bed-lit transition-colors cursor-pointer"
                            >
                                <span>Open 3D Story Archive</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Navigation
