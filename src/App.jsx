import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { MessageSquare } from 'lucide-react'
import Lenis from 'lenis'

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
import { resolveViewMode } from './utils/urlState'

const PerformanceInspector = lazy(() => import('./components/PerformanceInspector'))
const StoryMode = lazy(() => import('./components/StoryMode'))
const PortfolioAssistant = lazy(() => import('./components/PortfolioAssistant'))

function App() {
    const [activeMode, setActiveMode] = useState('site')
    const [inspectorOpen, setInspectorOpen] = useState(false)
    const [assistantOpen, setAssistantOpen] = useState(false)
    const [hasOpenedAssistant, setHasOpenedAssistant] = useState(false)
    const [soundEnabled, setSoundEnabled] = useState(false)
    const lenisRef = useRef(null)

    const openAssistant = useCallback(() => {
        setHasOpenedAssistant(true)
        setAssistantOpen(true)
    }, [])

    useEffect(() => {
        const checkMode = () => {
            setActiveMode(resolveViewMode(window.location.search, window.location.hash))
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
        setActiveMode(mode)
        if (mode === 'story') {
            window.history.pushState(null, '', '?v=story')
        } else {
            window.history.pushState(null, '', `?v=site${window.location.hash}`)
        }
    }, [])

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined
        }

        const lenis = new Lenis({
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.9,
        })
        lenisRef.current = lenis

        let rafId
        function raf(time) {
            lenis.raf(time)
            rafId = requestAnimationFrame(raf)
        }
        rafId = requestAnimationFrame(raf)

        return () => {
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

    const toggleSound = () => {
        setSoundEnabled((prev) => !prev)
    }

    const storyOpen = activeMode === 'story'

    return (
        <div className="App relative min-h-dvh text-ink-primary">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-carbon focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:uppercase focus:tracking-wider focus:text-bed-lit"
            >
                Skip to main content
            </a>

            <div aria-hidden={storyOpen || undefined} inert={storyOpen ? '' : undefined}>
                <RightScrollHUD />

                <Navigation onOpenStory={() => handleModeChange('story')} />

                <main id="main-content" className="relative">
                    <Hero
                        onOpenStory={() => handleModeChange('story')}
                        onOpenAssistant={openAssistant}
                    />
                    <Projects />
                    <Experience />
                    <Capabilities />
                    <RecentWork />
                    <Contact onOpenAssistant={openAssistant} />
                </main>

                <Footer
                    onOpenStory={() => handleModeChange('story')}
                    onOpenInspector={() => setInspectorOpen(true)}
                    onOpenAssistant={openAssistant}
                />
            </div>

            <FloatingDock
                activeMode={activeMode}
                setActiveMode={handleModeChange}
                onOpenInspector={() => setInspectorOpen(true)}
                soundEnabled={soundEnabled}
                toggleSound={toggleSound}
            />

            {!assistantOpen && !storyOpen && (
                <button
                    type="button"
                    onClick={openAssistant}
                    aria-label="Open Ask AI assistant"
                    className="fixed bottom-[max(4.5rem,calc(env(safe-area-inset-bottom)+4rem))] right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 border-[1.5px] border-carbon bg-carbon px-4 py-2.5 text-bed-lit hover:bg-carbon-slate transition-colors cursor-pointer"
                >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span className="font-display text-sm font-bold uppercase tracking-wider">
                        Ask AI
                    </span>
                </button>
            )}

            {inspectorOpen && (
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

            {storyOpen && (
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
