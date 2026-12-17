import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { MessageSquare } from 'lucide-react'
import Lenis from 'lenis'

import { matchRoute } from './utils/router'
import ServicesPage from './components/pages/ServicesPage'
import ProjectsIndexPage from './components/pages/ProjectsIndexPage'
import ProjectCaseStudyPage from './components/pages/ProjectCaseStudyPage'
import ContactPage from './components/pages/ContactPage'
import SkillsPage from './components/pages/SkillsPage'
import OpenSourcePage from './components/pages/OpenSourcePage'
import ExperiencePage from './components/pages/ExperiencePage'
import NotFoundPage from './components/pages/NotFoundPage'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Capabilities from './components/Capabilities'
import RecentWork from './components/RecentWork'
import Contact from './components/Contact'
import Footer from './components/Footer'

import RightScrollHUD from './components/RightScrollHUD'
import FloatingDock from './components/FloatingDock'
import { useFluidReveal } from './hooks/useFluidReveal'
import { MOTION_TOKENS, extractSectionIdFromHash } from './utils/motion'
import { resolveViewMode } from './utils/urlState'

const PerformanceInspector = lazy(() => import('./components/PerformanceInspector'))
const StoryMode = lazy(() => import('./components/StoryMode'))
const PortfolioAssistant = lazy(() => import('./components/PortfolioAssistant'))

function App({ pathname }) {
    const route = matchRoute(pathname)
    const overview = route.isHome || route.isStory
    const Page = route.meta.service ? ServicesPage : route.projectId ? ProjectCaseStudyPage : {
        services: ServicesPage,
        projects: ProjectsIndexPage,
        experience: ExperiencePage,
        skills: SkillsPage,
        'open-source': OpenSourcePage,
        contact: ContactPage,
        'not-found': NotFoundPage,
    }[route.key]
    const [activeMode, setActiveMode] = useState('site')
    const [hasOpenedStory, setHasOpenedStory] = useState(false)
    const [inspectorOpen, setInspectorOpen] = useState(false)
    const [hasOpenedInspector, setHasOpenedInspector] = useState(false)
    const [assistantOpen, setAssistantOpen] = useState(false)
    const [hasOpenedAssistant, setHasOpenedAssistant] = useState(false)
    const [dockScrolled, setDockScrolled] = useState(false)
    const [soundEnabled, setSoundEnabled] = useState(false)
    const lenisRef = useRef(null)
    const appRootRef = useRef(null)

    useFluidReveal(appRootRef)

    const openAssistant = useCallback(() => {
        setHasOpenedAssistant(true)
        setAssistantOpen(true)
    }, [])

    const openInspector = useCallback(() => {
        setHasOpenedInspector(true)
        setInspectorOpen(true)
    }, [])

    useEffect(() => {
        const timer = setTimeout(() => {
            import('./components/PortfolioAssistant').catch(() => {})
        }, 900)
        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        const checkMode = () => {
            const nextMode = route.isStory ? 'story' : resolveViewMode(window.location.search, window.location.hash)
            setActiveMode(nextMode)
            if (nextMode === 'story') {
                setHasOpenedStory(true)
            }
        }
        checkMode()
        window.addEventListener('popstate', checkMode)
        window.addEventListener('hashchange', checkMode)
        return () => {
            window.removeEventListener('popstate', checkMode)
            window.removeEventListener('hashchange', checkMode)
        }
    }, [])

    const handleModeChange = useCallback((mode) => {
        if (route.isStory && mode === 'site') return window.location.assign('/')
        if (!overview && mode === 'story') return window.location.assign('/story')
        if (mode === 'story') {
            setHasOpenedStory(true)
        }
        setActiveMode(mode)
        if (route.isStory && mode === 'site') return window.location.assign('/')
        if (!overview && mode === 'story') return window.location.assign('/story')
        if (mode === 'story') {
            window.history.pushState(null, '', '?v=story')
        } else {
            window.history.pushState(null, '', `?v=site${window.location.hash === '#story' ? '' : window.location.hash}`)
        }
    }, [])

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined
        }

        const lenis = new Lenis({
            duration: 1.24,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.88,
        })
        lenisRef.current = lenis

        const handleAnchorClick = (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                return
            }
            const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
            if (!anchor) return

            const rawHref = anchor.getAttribute('href')
            const sectionId = extractSectionIdFromHash(rawHref)
            if (!sectionId) return

            const targetEl = document.getElementById(sectionId)
            if (!targetEl) return

            event.preventDefault()
            if (window.location.hash !== rawHref) {
                window.history.pushState(null, '', rawHref)
            }
            lenis.scrollTo(targetEl, {
                offset: sectionId === 'hero' ? -96 : MOTION_TOKENS.scrollOffsetPx,
                duration: MOTION_TOKENS.scrollDurationSec,
            })
        }

        document.addEventListener('click', handleAnchorClick)

        let rafId
        function raf(time) {
            lenis.raf(time)
            rafId = requestAnimationFrame(raf)
        }
        rafId = requestAnimationFrame(raf)

        return () => {
            document.removeEventListener('click', handleAnchorClick)
            cancelAnimationFrame(rafId)
            lenis.destroy()
            lenisRef.current = null
        }
    }, [])

    useEffect(() => {
        if (!lenisRef.current) return
        if (activeMode === 'story') {
            lenisRef.current.stop()
        } else {
            lenisRef.current.start()
        }
    }, [activeMode])

    useEffect(() => {
        const onScroll = () => {
            setDockScrolled(window.scrollY > 360)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleScrollToTop = useCallback(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: MOTION_TOKENS.scrollDurationSec })
        } else {
            window.scrollTo({ top: 0, behavior: 'auto' })
        }
    }, [])

    const toggleSound = () => {
        setSoundEnabled((prev) => !prev)
    }

    const storyOpen = activeMode === 'story'
    const launcherVisible = !assistantOpen && !storyOpen

    return (
        <div ref={appRootRef} className="App relative min-h-dvh text-ink-primary">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-carbon focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:uppercase focus:tracking-wider focus:text-bed-lit"
            >
                Skip to main content
            </a>

            <div aria-hidden={storyOpen || undefined} inert={storyOpen ? '' : undefined}>
                {overview && <RightScrollHUD />}

                <Navigation overview={overview} onOpenStory={() => handleModeChange('story')} />

                <main id="main-content" className="relative">
                    {overview ? <>
                    <Hero
                        onOpenStory={() => handleModeChange('story')}
                        onOpenAssistant={openAssistant}
                    />
                    <Projects />
                    <Experience />
                    <Capabilities />
                    <RecentWork />
                    <Contact onOpenAssistant={openAssistant} />
                    </> : <Page service={route.meta.service} projectId={route.projectId} onOpenAssistant={openAssistant} />}
                </main>

                <Footer overview={overview}
                    onOpenStory={() => handleModeChange('story')}
                    onOpenInspector={openInspector}
                    onOpenAssistant={openAssistant}
                />
            </div>

            <FloatingDock
                visible={dockScrolled}
                activeMode={activeMode}
                setActiveMode={handleModeChange}
                onOpenInspector={openInspector}
                onScrollToTop={handleScrollToTop}
                soundEnabled={soundEnabled}
                toggleSound={toggleSound}
            />

            <button
                type="button"
                onClick={openAssistant}
                aria-label="Open Ask AI assistant"
                aria-hidden={!launcherVisible || undefined}
                tabIndex={launcherVisible ? 0 : -1}
                data-state={launcherVisible ? 'open' : 'closed'}
                data-dock={dockScrolled ? 'active' : 'idle'}
                className="fluid-launcher fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 border-[1.5px] border-carbon bg-carbon px-4 py-2.5 text-bed-lit hover:bg-carbon-slate transition-colors cursor-pointer"
            >
                <span className="tactile-inner inline-flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span className="font-display text-sm font-bold uppercase tracking-wider">
                        Ask AI
                    </span>
                </span>
            </button>

            {hasOpenedInspector && (
                <Suspense fallback={null}>
                    <PerformanceInspector
                        isOpen={inspectorOpen}
                        onClose={() => setInspectorOpen(false)}
                    />
                </Suspense>
            )}

            {hasOpenedAssistant && (
                <Suspense fallback={null}>
                    <PortfolioAssistant
                        isOpen={assistantOpen}
                        onClose={() => setAssistantOpen(false)}
                    />
                </Suspense>
            )}

            {(storyOpen || hasOpenedStory) && (
                <Suspense fallback={null}>
                    <StoryMode
                        isOpen={storyOpen}
                        onClose={() => handleModeChange('site')}
                        soundEnabled={soundEnabled}
                        toggleSound={toggleSound}
                    />
                </Suspense>
            )}
        </div>
    )
}

export default App
