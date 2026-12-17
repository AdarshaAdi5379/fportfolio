import { useEffect, useState } from 'react'

const SECTIONS = [
    { id: 'hero', number: '00', label: 'Top' },
    { id: 'projects', number: '01', label: 'Work' },
    { id: 'experience', number: '02', label: 'Exp' },
    { id: 'capabilities', number: '03', label: 'Arch' },
    { id: 'repositories', number: '04', label: 'Code' },
    { id: 'contact', number: '05', label: 'Hire' },
]

function RightScrollHUD() {
    const [activeSection, setActiveSection] = useState('hero')

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + window.innerHeight * 0.35
            for (let i = SECTIONS.length - 1; i >= 0; i--) {
                const el = document.getElementById(SECTIONS[i].id)
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(SECTIONS[i].id)
                    break
                }
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll()
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <aside
            aria-label="Timetable section tick rail"
            className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end gap-2 select-none"
        >
            <div className="w-[1.5px] h-8 bg-carbon/40 mr-2" />

            {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id
                return (
                    <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        aria-label={`Jump to ${sec.label}`}
                        className="group flex items-center gap-2 py-0.5"
                    >
                        <span
                            className={`font-mono text-[10px] tabular-nums transition-all duration-300 [transition-timing-function:var(--ease-fluid-soft)] ${
                                isActive
                                    ? 'bg-carbon text-bed-lit px-1.5 py-0.5 font-semibold'
                                    : 'text-carbon/75 group-hover:text-carbon'
                            }`}
                        >
                            {sec.number}
                        </span>
                        <span
                            className={`block transition-all duration-500 [transition-timing-function:var(--ease-fluid-soft)] ${
                                isActive
                                    ? 'w-5 h-[2px] bg-carbon'
                                    : 'w-2 h-[1.5px] bg-carbon/45 group-hover:w-3.5 group-hover:bg-carbon'
                            }`}
                        />
                    </a>
                )
            })}

            <div className="w-[1.5px] h-8 bg-carbon/40 mr-2" />
        </aside>
    )
}

export default RightScrollHUD
