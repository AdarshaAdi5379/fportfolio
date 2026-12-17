import { Calendar, CheckCircle2, MapPin } from 'lucide-react'

function Experience() {
    const roles = [
        {
            company: 'Royal Epic Interior & Furniture',
            role: 'Software Developer',
            period: 'Aug 2026 — Present',
            location: 'Bengaluru, India',
            type: 'Current Role',
            badgeClass: 'bg-bottle text-ivory',
            highlights: [
                'Architected and actively maintain the customer-facing e-commerce storefront in React, TypeScript, Node.js, Express, Supabase, and Razorpay — processing 120+ customer orders with 80+ cataloged products.',
                'Engineered a comprehensive 22-module administrative ERP managing catalog inventory, orders, quotations, automated invoice generation, appointments, and reporting, reducing manual operational overhead by ~40%.',
                'Built an integrated Telecaller CRM featuring automated website enquiry capture, lead assignment algorithms, call logging, follow-up scheduling, and granular role-based access control (RBAC).',
                'Developed and deployed an internal Android Field Sales CRM in React Native, Expo, and Supabase featuring GPS-verified on-site visits, photo proof capture, real-time employee location tracking, and Firebase push notifications.',
            ],
            tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'React Native', 'Razorpay', 'Firebase'],
        },
        {
            company: 'Edubricz Technologies',
            role: 'Full Stack Developer',
            period: 'Jan 2026 — Jul 2026',
            location: 'Bengaluru, India',
            type: 'Full-Time Experience',
            badgeClass: 'bg-vermilion text-ivory',
            highlights: [
                'Engineered key subsystems for HOST, a deployment management platform used to host, orchestrate, and supervise 50+ projects across 70+ Docker containers and AWS EC2 instances.',
                'Built React control dashboards and Django REST APIs implementing authentication, multi-tenant isolation, container resource quotas, and automated deployment workflows.',
                'Automated tenant provisioning pipelines and managed AWS infrastructure including automated backup snapshots to encrypted S3 buckets, health monitoring, and container failover routines.',
                'Built and deployed a field sales tracking platform used daily by 8 sales representatives coordinating school partner networks across 70+ educational institutions.',
            ],
            tech: ['React', 'Python', 'Django REST', 'Docker', 'AWS EC2', 'AWS S3', 'Nginx', 'MySQL'],
        },
        {
            company: 'PES Institute of Technology & Management',
            role: 'B.E. in Computer Science & Engineering',
            period: '2022 — 2026',
            location: 'Shivamogga / Bengaluru, India',
            type: 'Education',
            badgeClass: 'bg-carbon-slate text-bed-lit',
            highlights: [
                'Graduated with 8.0 / 10 CGPA, establishing core competencies in Data Structures, Algorithms, Distributed Computing, Database Management Systems, and Computer Networks.',
                'Pine Labs AWS Hackathon Winner: Engineered PayStream, an automated event-driven payment trigger pipeline.',
                'Authored and presented research on deep learning medical segmentation using GM-UNet and Visual Mamba architectures.',
            ],
            tech: ['Algorithms', 'Data Structures', 'Distributed Systems', 'Computer Networks', 'Machine Learning'],
        },
    ]

    return (
        <section id="experience" className="relative py-20 md:py-28 border-b-[1.5px] border-carbon">
            <div className="shell">
                <div data-fluid-rule className="mb-12 md:mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end border-b-[1.5px] border-carbon pb-6">
                    <h2 className="font-display font-extrabold uppercase text-4xl sm:text-6xl tracking-[-0.02em] text-carbon leading-none text-balance">
                        Production Track Record
                    </h2>
                    <p className="max-w-md text-base text-ink-secondary font-medium leading-relaxed text-pretty">
                        Demonstrated ownership delivering commercial storefronts, internal ERPs, and cloud container infrastructure.
                    </p>
                </div>

                {/* Role Timetable Plates */}
                <div className="space-y-8">
                    {roles.map((item, idx) => (
                        <article
                            key={item.company}
                            data-fluid-item
                            style={{ '--stagger': idx }}
                            className="border-[1.5px] border-carbon"
                        >
                            {/* Carbon Header Bar */}
                            <div className="bg-carbon text-ivory px-6 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                                <div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-ivory">
                                            {item.role}
                                        </h3>
                                        <span className={`font-display text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 ${item.badgeClass}`}>
                                            {item.type}
                                        </span>
                                    </div>
                                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-ink-onDarkMuted">
                                        <span className="font-semibold text-bed-lit">{item.company}</span>
                                        <span className="text-ivory/30">·</span>
                                        <span className="inline-flex items-center gap-1 font-mono text-xs">
                                            <MapPin className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                                            <span>{item.location}</span>
                                        </span>
                                    </div>
                                </div>

                                <div className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-bed-lit border border-ivory/25 px-3 py-1.5 self-start md:self-auto">
                                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>{item.period}</span>
                                </div>
                            </div>

                            {/* Opaque Bible Ivory Body */}
                            <div className="bg-ivory p-6 sm:p-8">
                                <ul className="space-y-3 mb-6">
                                    {item.highlights.map((point, pIdx) => (
                                        <li key={pIdx} className="flex items-start gap-2.5 text-base text-ink-secondary leading-relaxed text-pretty">
                                            <CheckCircle2 className="w-4 h-4 text-bottle mt-1 flex-shrink-0" aria-hidden="true" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-4 border-t border-carbon/20 flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-xs font-semibold uppercase text-ink-muted mr-2">
                                        Stack:
                                    </span>
                                    {item.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="font-mono text-xs border border-carbon/30 bg-ivory-warm px-2.5 py-0.5 text-carbon"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
