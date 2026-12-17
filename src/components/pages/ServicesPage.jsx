import { SERVICES } from '../../data/services'
import { CASE_STUDIES } from '../../data/portfolioData'
import PageShell from './PageShell'

export default function ServicesPage({ service }) {
    const crumbs = [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }]
    const heading = 'font-display text-3xl font-bold uppercase'
    if (!service) return (
        <PageShell breadcrumbs={crumbs} title="Engineering services"
            subtitle="Choose a project type to see what I can build, how it works and where I’ve used it.">
            <div className="border-t-[1.5px] border-carbon">
                {SERVICES.map(item => (
                    <a key={item.slug} href={`/services/${item.slug}`}
                        className="grid gap-3 md:grid-cols-2 bg-ivory hover:bg-ivory-warm p-6 border-b-[1.5px] border-carbon">
                        <h2 className={heading + ' underline underline-offset-4'}>{item.title}</h2>
                        <p>{item.summary}</p>
                    </a>
                ))}
            </div>
        </PageShell>
    )
    return (
        <PageShell breadcrumbs={[...crumbs, { label: service.title }]} title={service.title}
            subtitle={service.summary} backHref="/services" backLabel="All services">
            <div className="grid md:grid-cols-2 border-[1.5px] border-carbon bg-ivory">
                <section className="p-6 sm:p-8 space-y-4">
                    <h2 className={heading}>Where I can help</h2>
                    <p>{service.problem}</p>
                    <h2 className={heading}>What I can deliver</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        {service.deliverables.map(item => <li key={item}>{item}</li>)}
                    </ul>
                    <p><strong>Tools</strong> · {service.stack}</p>
                </section>
                <section className="p-6 sm:p-8 bg-carbon text-ivory space-y-5">
                    <h2 className={heading + ' text-bed-lit'}>Related work</h2>
                    {service.projects.map(id => {
                        const study = CASE_STUDIES.find(item => item.id === id)
                        return <div key={id}>
                            <a className="font-bold underline underline-offset-4" href={`/projects/${id}`}>{study.title}</a>
                            <p className="mt-2">{study.metrics[0]}</p>
                        </div>
                    })}
                    <p className="border-t border-ivory/40 pt-5">{service.prompt}</p>
                    <a className="inline-block bg-bed-lit text-carbon px-5 py-3 font-display uppercase font-bold"
                        href={`/contact?service=${service.slug}`}>Discuss this project</a>
                </section>
            </div>
        </PageShell>
    )
}
