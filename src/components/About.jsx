function About() {
    const capabilities = [
        'Full Stack Web Apps (React, TS)',
        'AI, RAG & LLM Integration (OpenAI, Gemini)',
        'Backend & APIs (FastAPI, Django, Node)',
        'Cloud & DevOps (AWS EC2/S3, Docker, CI/CD)',
        'Databases (PostgreSQL, MySQL, ChromaDB)',
        'Auth, RBAC & Payments (Razorpay)',
    ]

    return (
        <section
            id="about"
            className="py-24 md:py-36 bg-editorial-bg border-b border-editorial-border"
        >
            <div className="editorial-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    {/* Left Column: Section Metadata, Large Headline & Capabilities (5 Cols) */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                            {/* Section Label */}
                            <span className="text-[11px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                                A FEW WORDS ABOUT ME
                            </span>

                            {/* Large Editorial Statement */}
                            <h2 className="text-section-fluid font-light text-editorial-text leading-[1.08] tracking-tight">
                                Building systems that work beyond the prototype.
                            </h2>
                        </div>

                        {/* Capabilities Block */}
                        <div className="mt-12 lg:mt-16 pt-8 border-t border-editorial-border">
                            <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-4">
                                I&apos;M GOOD AT:
                            </span>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-editorial-text">
                                {capabilities.map((skill) => (
                                    <li key={skill} className="flex items-center gap-2.5 font-normal">
                                        <span className="w-1.5 h-1.5 rounded-full bg-editorial-accent flex-shrink-0" aria-hidden="true" />
                                        <span>{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Narrative Copy & Engineering Philosophy (7 Cols) */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-base md:text-lg text-editorial-text/85 font-normal leading-relaxed">
                        <p>
                            I am a Software Engineer based in Bengaluru with hands-on experience building
                            and deploying full stack web applications, AI-powered products, and cloud-native systems.
                            My engineering approach focuses on building clean, reliable architectures that solve real operational needs.
                        </p>

                        <p className="text-editorial-muted">
                            Currently developing the commercial e-commerce platform and 22-module ERP system at
                            <strong> Royal Epic Interior & Furniture</strong> (May 2026 – Present), including Gemini-based AI consultation.
                            Previously at <strong>Edubricz Technologies</strong> (Jan 2026 – Apr 2026), I engineered the HOST deployment
                            platform managing 50+ projects across 70+ Docker/AWS EC2 containers and built school sales tracking systems.
                        </p>

                        <p className="text-editorial-muted">
                            I am also the creator of <a href="https://scritur.space" target="_blank" rel="noopener noreferrer" className="underline text-editorial-text hover:text-editorial-muted">Scritur</a> (scritur.space), an AI learning platform serving 20+ active users.
                            Graduated from PES Institute of Technology and Management, Shivamogga with a B.E. in Computer Science (2022–2026, CGPA: 8.0/10).
                        </p>

                        {/* Freelance & Collaboration Callout */}
                        <div className="pt-6 border-t border-editorial-border/60">
                            <div className="p-6 bg-editorial-surface border border-editorial-border">
                                <span className="text-[10px] uppercase tracking-editorial text-editorial-muted font-medium block mb-2">
                                    AVAILABLE FOR WORK
                                </span>
                                <p className="text-sm text-editorial-text leading-relaxed">
                                    Open to full-time engineering roles, high-impact freelance projects, and technical contracts.
                                    If you need an engineer to architect, build, and deploy production-ready web apps or AI integrations, let&apos;s connect.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
