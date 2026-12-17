import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'

function Contact({ onOpenAssistant, service }) {
    const [copied, setCopied] = useState(false)
    const copyTimerRef = useRef(null)
    const email = 'adarshakk1234@gmail.com'
    const subject = service ? '?subject=' + encodeURIComponent(service.title + ' project inquiry') : ''

    useEffect(() => () => clearTimeout(copyTimerRef.current), [])

    const handleCopy = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(email)
            } else {
                const ta = document.createElement('textarea')
                ta.value = email
                ta.setAttribute('readonly', '')
                ta.style.position = 'fixed'
                ta.style.opacity = '0'
                document.body.appendChild(ta)
                ta.select()
                const ok = document.execCommand('copy')
                document.body.removeChild(ta)
                if (!ok) return
            }
            setCopied(true)
            clearTimeout(copyTimerRef.current)
            copyTimerRef.current = setTimeout(() => setCopied(false), 2500)
        } catch {
            setCopied(false)
        }
    }

    return (
        <section id="contact" className="relative py-20 md:py-28">
            <div className="shell">
                <div data-fluid-rule className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-6">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none text-balance">
                        Hire Or Start A Contract
                    </h2>
                    <p className="max-w-md text-base text-ink-secondary font-medium leading-relaxed text-pretty">
                        Open to full-time software engineering roles, founding engineer positions, and technical builds.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Carbon Contact Board (8 cols) */}
                    <div data-fluid-item style={{ '--stagger': 0 }} className="lg:col-span-8 carbon-plate p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/20 pb-3">
                            <span className="font-display text-lg font-bold uppercase tracking-wider text-bed-lit">
                                Direct Dispatch Channels
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => onOpenAssistant?.()}
                                    className="inline-flex items-center gap-1.5 font-mono text-xs bg-carbon-slate text-bed-lit hover:bg-bed hover:text-carbon px-2.5 py-0.5 font-semibold transition-colors cursor-pointer"
                                >
                                    <MessageSquare className="w-3 h-3" aria-hidden="true" />
                                    <span>ASK AI</span>
                                </button>
                                <span className="font-mono text-xs text-ivory bg-bottle px-2.5 py-0.5 font-semibold">
                                    IMMEDIATE RESPONSE
                                </span>
                            </div>
                        </div>

                        {/* Email Row */}
                        <div className="space-y-2">
                            <span className="font-mono text-xs uppercase tracking-wider text-ink-onDarkMuted block">
                                Direct Email
                            </span>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-ivory text-carbon border-[1.5px] border-carbon p-4">
                                <a
                                    href={`mailto:${email}${subject}`}
                                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-carbon hover:text-vermilion transition-colors [overflow-wrap:anywhere]"
                                >
                                    {email}
                                </a>
                                <div className="flex items-center gap-2 self-start sm:self-auto flex-shrink-0">
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        aria-live="polite"
                                        className={`inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-ivory-warm px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider text-carbon hover:bg-bed transition-colors cursor-pointer ${copied ? 'copy-confirmed' : ''}`}
                                    >
                                        {copied ? <Check className="w-3.5 h-3.5 text-bottle" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                                        <span>{copied ? 'Copied' : 'Copy'}</span>
                                    </button>
                                    <a
                                        href={`mailto:${email}${subject}`}
                                        className="inline-flex items-center gap-1.5 bg-carbon px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-bed-lit hover:bg-carbon-slate transition-colors border-[1.5px] border-carbon"
                                    >
                                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Send Mail</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Phone Row */}
                        <div className="space-y-2">
                            <span className="font-mono text-xs uppercase tracking-wider text-ink-onDarkMuted block">
                                Telephone / WhatsApp
                            </span>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-ivory text-carbon border-[1.5px] border-carbon p-4">
                                <a
                                    href="tel:+918050790981"
                                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-carbon hover:text-vermilion transition-colors"
                                >
                                    +91 8050790981
                                </a>
                                <a
                                    href="tel:+918050790981"
                                    className="inline-flex items-center gap-1.5 border-[1.5px] border-carbon bg-ivory-warm px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-carbon hover:bg-bed transition-colors self-start sm:self-auto"
                                >
                                    <Phone className="w-3.5 h-3.5 text-bottle" aria-hidden="true" />
                                    <span>Call Direct</span>
                                </a>
                            </div>
                        </div>

                        {/* External Profiles */}
                        <div className="pt-3 border-t border-ivory/20 flex flex-wrap items-center gap-6 font-mono text-xs">
                            <a
                                href="https://scritur.space"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-bed-lit hover:underline"
                            >
                                <span>scritur.space</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <a
                                href="https://linkedin.com/in/adarshakk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-ivory hover:text-bed-lit transition-colors"
                            >
                                <span>LinkedIn</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <a
                                href="https://github.com/AdarshaAdi5379"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-ivory hover:text-bed-lit transition-colors"
                            >
                                <span>GitHub</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    {/* Availability Notes Pane (4 cols) */}
                    <aside data-fluid-item style={{ '--stagger': 1 }} className="lg:col-span-4 ivory-pane p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div>
                            <div className="flex items-center justify-between pb-3 border-b-[1.5px] border-carbon mb-5">
                                <span className="font-display text-lg font-bold uppercase tracking-wider text-carbon">
                                    Availability Notes
                                </span>
                                <span className="font-mono text-xs font-semibold bg-bottle text-ivory px-2 py-0.5">
                                    OPEN
                                </span>
                            </div>

                            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-6">
                                Available for full-time software engineering roles across India and global remote teams, plus scoped technical contracts.
                            </p>

                            <ul className="space-y-3 border-t border-carbon/20 pt-4 font-mono text-xs text-carbon">
                                <li className="flex items-center gap-2">
                                    <MapPin className="w-3.5 h-3.5 text-vermilion flex-shrink-0" aria-hidden="true" />
                                    <span>Bengaluru, Karnataka, India</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-bottle flex-shrink-0" aria-hidden="true" />
                                    <span>Immediate / Short Notice</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-carbon flex-shrink-0" aria-hidden="true" />
                                    <span>Full-Stack, Cloud &amp; Applied AI</span>
                                </li>
                            </ul>
                        </div>

                        <a
                            href="/Adarsha_.pdf"
                            download
                            className="rake-box inline-flex items-center justify-center w-full bg-carbon py-3.5 text-bed-lit hover:bg-carbon-slate transition-colors duration-200 border-[1.5px] border-carbon"
                        >
                            <span className="rake-unskew tactile-inner inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
                                <FileDown className="action-down w-4 h-4" aria-hidden="true" />
                                <span>Download Resume (PDF)</span>
                            </span>
                        </a>
                    </aside>
                </div>
            </div>
        </section>
    )
}

export default Contact
