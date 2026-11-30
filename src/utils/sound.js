// Subtle UI sound synthesis using native Web Audio API

let audioCtx = null

function getAudioContext() {
    if (typeof window === 'undefined') return null
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (AudioContextClass) {
            audioCtx = new AudioContextClass()
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume()
    }
    return audioCtx
}

export function playClickSound(enabled = true) {
    if (!enabled) return
    try {
        const ctx = getAudioContext()
        if (!ctx) return

        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sine'
        // Crisp high-end mechanical tick
        osc.frequency.setValueAtTime(1400, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.035)

        gain.gain.setValueAtTime(0.04, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start()
        osc.stop(ctx.currentTime + 0.04)
    } catch {
        // Silently ignore audio autoplay restrictions
    }
}

export function playToneChord(enabled = true) {
    if (!enabled) return
    try {
        const ctx = getAudioContext()
        if (!ctx) return

        const freqs = [440, 554.37, 659.25] // A major triad
        freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()

            osc.type = 'sine'
            osc.frequency.setValueAtTime(freq, ctx.currentTime)

            gain.gain.setValueAtTime(0.02 / (i + 1), ctx.currentTime)
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3)

            osc.connect(gain)
            gain.connect(ctx.destination)

            osc.start()
            osc.stop(ctx.currentTime + 0.32)
        })
    } catch {
        // Silently ignore
    }
}
