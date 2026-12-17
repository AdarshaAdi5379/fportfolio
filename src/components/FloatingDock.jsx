import { ArrowUp, Code2, Layers, Volume2, VolumeX } from 'lucide-react'
import { playClickSound } from '../utils/sound'

function FloatingDock({
    visible = false,
    activeMode,
    setActiveMode,
    onOpenInspector,
    onScrollToTop,
    soundEnabled,
    toggleSound,
}) {
    const showDock = visible || activeMode === 'story'

    const scrollToTop = () => {
        playClickSound(soundEnabled)
        if (onScrollToTop) {
            onScrollToTop()
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const handleModeSwitch = (mode) => {
        playClickSound(soundEnabled)
        setActiveMode(mode)
    }

    return (
        <div
            aria-hidden={!showDock || undefined}
            inert={!showDock ? '' : undefined}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none"
        >
            <nav
                aria-label="Timetable control strip"
                data-state={showDock ? 'open' : 'closed'}
                className="fluid-dock inline-flex items-center bg-carbon border-[1.5px] border-carbon text-ivory"
            >
                <button
                    type="button"
                    onClick={() => {
                        playClickSound(soundEnabled)
                        onOpenInspector()
                    }}
                    className="flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-3 font-mono text-xs text-ink-onDarkMuted hover:text-bed-lit hover:bg-carbon-slate transition-colors duration-200 cursor-pointer border-r border-ivory/20"
                    aria-label="Inspect Live Client Performance & Architecture"
                    title="Inspect Live Client Performance & Architecture"
                >
                    <span className="tactile-inner inline-flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                        <span className="hidden sm:inline font-display font-bold uppercase tracking-wider text-xs">Specs</span>
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => handleModeSwitch('site')}
                    aria-pressed={activeMode === 'site'}
                    className={`min-h-[40px] px-2.5 sm:px-4 font-display text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer border-r border-ivory/20 ${
                        activeMode === 'site'
                            ? 'bg-bed text-carbon'
                            : 'text-ivory hover:bg-carbon-slate'
                    }`}
                >
                    <span className="tactile-inner block">Timetable</span>
                </button>

                <button
                    type="button"
                    onClick={() => handleModeSwitch('story')}
                    aria-pressed={activeMode === 'story'}
                    className={`flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-4 font-display text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer border-r border-ivory/20 ${
                        activeMode === 'story'
                            ? 'bg-bed text-carbon'
                            : 'text-ivory hover:bg-carbon-slate'
                    }`}
                >
                    <span className="tactile-inner inline-flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>3D Archive</span>
                    </span>
                </button>

                <button
                    type="button"
                    onClick={toggleSound}
                    aria-pressed={soundEnabled}
                    aria-label={soundEnabled ? 'Disable UI Sound Effects' : 'Enable UI Sound Effects'}
                    className="min-h-[40px] min-w-[40px] px-3 font-mono text-xs text-ink-onDarkMuted hover:text-bed-lit hover:bg-carbon-slate transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer border-r border-ivory/20"
                    title={soundEnabled ? 'Disable UI Sound Effects' : 'Enable UI Sound Effects'}
                >
                    <span className="tactile-inner inline-flex items-center gap-1.5">
                        {soundEnabled ? (
                            <>
                                <Volume2 className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                                <span className="hidden md:inline text-[11px] text-bed-lit">Audio</span>
                            </>
                        ) : (
                            <>
                                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                                <span className="hidden md:inline text-[11px]">Mute</span>
                            </>
                        )}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={scrollToTop}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center text-ink-onDarkMuted hover:text-bed-lit hover:bg-carbon-slate transition-colors duration-200 cursor-pointer"
                    aria-label="Scroll to top"
                    title="Scroll to Top"
                >
                    <span className="tactile-inner flex items-center justify-center">
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                </button>
            </nav>
        </div>
    )
}

export default FloatingDock
