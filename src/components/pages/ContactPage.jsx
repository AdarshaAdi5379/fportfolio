import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SERVICES } from '../../data/services'
import Contact from '../Contact'
import PageShell from './PageShell'

function ContactPage({ onOpenAssistant }) {
    const [service, setService] = useState(null)
    useEffect(() => {
        const slug = new URLSearchParams(window.location.search).get('service')
        setService(SERVICES.find(item => item.slug === slug))
    }, [])
    return (
        <PageShell
            breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
            badge="Hiring & Technical Contracts"
            title="Direct Contact & Availability"
            subtitle="Open to full-time Software Engineer, Full-Stack, AI Engineer, and Founding Engineer roles (Bengaluru or global remote) as well as scoped technical builds."
        >
            {service && <section className="mb-6 p-5 bg-ivory border border-carbon">
                <h2 className="font-display text-2xl font-bold uppercase">{service.title} inquiry</h2>
                <p>{service.prompt}</p>
            </section>}
            <div className="-my-16 sm:-my-20">
                <Contact service={service} onOpenAssistant={onOpenAssistant} />
            </div>

            <div className="mt-8 border-[1.5px] border-carbon bg-ivory-warm p-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-wider text-carbon font-semibold">
                    Inspect supporting proof before reaching out:
                </span>
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
                    <a href="/projects" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Case Studies</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/experience" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Experience</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a href="/open-source" className="inline-flex items-center gap-1 text-carbon hover:text-vermilion underline">
                        <span>Open Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </PageShell>
    )
}

export default ContactPage
