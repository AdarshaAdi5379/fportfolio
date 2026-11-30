import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
    ArrowUpRight,
    FileDown,
    Mail,
    MessageSquare,
    RotateCcw,
    Send,
    Square,
    X,
} from 'lucide-react'

const QUICK_PROMPTS = [
    'Which AI agent systems has Adarsha built?',
    'Tell me about Scritur and its architecture',
    'What is his backend & database experience?',
    'Is he open to full-time or contract roles?',
]

const PROJECT_LABELS = {
    scritur: 'Scritur · AI Learning RAG',
    'royal-epic': 'Royal Epic · ERP & Commerce',
    host: 'Host · Cloud Hosting',
    'sales-tracking': 'Sales Tracking · Route Ops',
    'tumor-diagnosis': 'Tumor Diagnosis · CV',
}

const INITIAL_ASSISTANT_MESSAGE = {
    id: 'welcome',
    role: 'assistant',
    content:
        'Ask about Adarsha K K’s production systems, LLM workflows, backend engineering, or availability for full-time and contract roles.',
}

const MAX_INPUT_CHARS = 500

function extractProjectRefs(text) {
    if (typeof text !== 'string' || !text) return []
    const matches = text.match(/#project=([a-z0-9-]+)/gi) || []
    const seen = new Set()
    const refs = []
    for (const raw of matches) {
        const id = raw.slice('#project='.length).toLowerCase()
        if (PROJECT_LABELS[id] && !seen.has(id)) {
            seen.add(id)
            refs.push({ id, label: PROJECT_LABELS[id] })
        }
    }
    return refs
}

function PortfolioAssistant({ isOpen, onClose }) {
    const [messages, setMessages] = useState([INITIAL_ASSISTANT_MESSAGE])
    const [input, setInput] = useState('')
    const [isStreaming, setIsStreaming] = useState(false)
    const [providerMeta, setProviderMeta] = useState(null)
    const [statusNotice, setStatusNotice] = useState(null)

    const modalRef = useRef(null)
    const closeButtonRef = useRef(null)
    const inputRef = useRef(null)
    const messagesEndRef = useRef(null)
    const previousFocusRef = useRef(null)
    const abortControllerRef = useRef(null)

    const stopStreaming = useCallback(() => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort()
            abortControllerRef.current = null
        }
        setIsStreaming(false)
    }, [])

    const handleClose = useCallback(() => {
        stopStreaming()
        onClose?.()
    }, [onClose, stopStreaming])

    useEffect(() => {
        if (!isOpen) return undefined

        previousFocusRef.current = document.activeElement
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const focusTimer = setTimeout(() => {
            inputRef.current?.focus()
        }, 10)

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                handleClose()
                return
            }

            if (event.key !== 'Tab' || !modalRef.current) return

            const focusable = modalRef.current.querySelectorAll(
                'button:not([disabled]), a[href], textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
            if (!focusable.length) return

            const first = focusable[0]
            const last = focusable[focusable.length - 1]
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first.focus()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => {
            clearTimeout(focusTimer)
            window.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
            if (
                previousFocusRef.current &&
                typeof previousFocusRef.current.focus === 'function'
            ) {
                previousFocusRef.current.focus()
            }
        }
    }, [isOpen, handleClose])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' })
    }, [messages, statusNotice, isStreaming])

    const handleReset = () => {
        stopStreaming()
        setMessages([INITIAL_ASSISTANT_MESSAGE])
        setStatusNotice(null)
        setProviderMeta(null)
        setInput('')
        inputRef.current?.focus()
    }

    const handleOpenProject = (projectId) => {
        handleClose()
        const targetHash = `#project=${projectId}`
        if (window.location.hash !== targetHash) {
            window.location.hash = targetHash
        } else {
            window.dispatchEvent(new HashChangeEvent('hashchange'))
        }
    }

    const submitMessage = async (rawText) => {
        const content = (rawText ?? input).trim()
        if (!content || isStreaming) return

        const userMsg = {
            id: `u-${Date.now()}`,
            role: 'user',
            content: content.slice(0, MAX_INPUT_CHARS),
        }

        const conversationForApi = [...messages, userMsg]
            .filter((msg) => msg.id !== 'welcome')
            .slice(-10)
            .map(({ role, content: text }) => ({ role, content: text }))

        const assistantId = `a-${Date.now()}`
        setMessages((prev) => [...prev, userMsg])
        setInput('')
        setStatusNotice(null)
        setIsStreaming(true)

        const controller = new AbortController()
        abortControllerRef.current = controller

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: conversationForApi }),
                signal: controller.signal,
            })

            const contentType = response.headers.get('content-type') || ''

            if (!response.ok || !contentType.includes('text/event-stream')) {
                const payload = await response.json().catch(() => ({}))
                setStatusNotice({
                    code: payload.code || `HTTP_${response.status}`,
                    message:
                        payload.error ||
                        'Assistant could not connect right now. Use direct contact below.',
                })
                return
            }

            setMessages((prev) => [
                ...prev,
                { id: assistantId, role: 'assistant', content: '' },
            ])

            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let buffer = ''
            let doneReceived = false

            while (!doneReceived) {
                const { value, done } = await reader.read()
                if (done) break

                buffer += decoder.decode(value, { stream: true })
                const lines = buffer.split(/\r?\n/)
                buffer = lines.pop() ?? ''

                for (const rawLine of lines) {
                    const line = rawLine.trim()
                    if (!line.startsWith('data:')) continue
                    const payload = line.slice(5).trim()
                    if (!payload) continue
                    if (payload === '[DONE]') {
                        doneReceived = true
                        break
                    }

                    try {
                        const parsed = JSON.parse(payload)
                        if (parsed.meta) {
                            setProviderMeta(parsed.meta)
                        } else if (typeof parsed.delta === 'string') {
                            setMessages((prev) =>
                                prev.map((msg) =>
                                    msg.id === assistantId
                                        ? { ...msg, content: msg.content + parsed.delta }
                                        : msg
                                )
                            )
                        } else if (parsed.error) {
                            setStatusNotice({
                                code: 'STREAM_INTERRUPTED',
                                message: parsed.error,
                            })
                        }
                    } catch {
                        // Ignore malformed keepalive fragments
                    }
                }
            }
        } catch (err) {
            if (err?.name !== 'AbortError') {
                setStatusNotice({
                    code: 'NETWORK_ERROR',
                    message:
                        'Unable to reach /api/chat right now. Reach Adarsha directly via email or WhatsApp below.',
                })
            }
        } finally {
            if (abortControllerRef.current === controller) {
                abortControllerRef.current = null
            }
            setIsStreaming(false)
        }
    }

    const handleFormSubmit = (event) => {
        event.preventDefault()
        submitMessage(input)
    }

    if (!isOpen) return null

    const statusBadgeText =
        statusNotice?.code === 'NO_API_KEYS'
            ? 'STANDBY'
            : providerMeta?.provider
              ? `${providerMeta.provider.toUpperCase()}`
              : 'GROQ · OPENROUTER'

    return createPortal(
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-carbon/80"
            data-lenis-prevent
            onClick={(event) => {
                if (event.target === event.currentTarget) handleClose()
            }}
        >
            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="portfolio-assistant-title"
                className="relative w-full max-w-2xl h-[85vh] max-h-[720px] bg-ivory border-2 border-carbon flex flex-col animate-modal-in overflow-hidden"
            >
                {/* Carbon Header */}
                <div className="bg-carbon text-ivory px-4 sm:px-6 py-3.5 border-b-2 border-carbon flex items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        <MessageSquare className="w-4 h-4 text-bed-lit shrink-0" aria-hidden="true" />
                        <h2
                            id="portfolio-assistant-title"
                            className="font-display font-extrabold uppercase tracking-[-0.01em] text-lg sm:text-xl text-ivory truncate"
                        >
                            Ask AI · Adarsha K K
                        </h2>
                        <span
                            className={`hidden sm:inline-block font-mono text-xs font-semibold px-2 py-0.5 tabular-nums shrink-0 ${
                                statusNotice?.code === 'NO_API_KEYS'
                                    ? 'bg-vermilion text-ivory'
                                    : 'bg-bottle text-ivory'
                            }`}
                        >
                            {statusBadgeText}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={handleReset}
                            aria-label="Reset conversation"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-ivory/80 hover:text-ivory hover:bg-carbon-slate transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span className="hidden sm:inline">Reset</span>
                        </button>
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={handleClose}
                            aria-label="Close AI assistant"
                            className="p-1.5 bg-carbon-slate text-ivory hover:bg-vermilion transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Quick Prompts Strip */}
                <div className="bg-ivory-warm border-b-[1.5px] border-carbon px-4 sm:px-6 py-2.5 shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                        {QUICK_PROMPTS.map((prompt) => (
                            <button
                                key={prompt}
                                type="button"
                                disabled={isStreaming}
                                onClick={() => submitMessage(prompt)}
                                className="px-2.5 py-1 bg-ivory hover:bg-carbon hover:text-ivory text-carbon text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer text-left"
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message Feed */}
                <div
                    className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4"
                    aria-live="polite"
                >
                    {messages.map((msg) => {
                        const isUser = msg.role === 'user'
                        const projectRefs = isUser ? [] : extractProjectRefs(msg.content)

                        return (
                            <div
                                key={msg.id}
                                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                            >
                                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary mb-1">
                                    {isUser ? 'Visitor' : 'Portfolio Assistant'}
                                </span>
                                <div
                                    className={`max-w-[90%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                                        isUser
                                            ? 'bg-carbon text-ivory font-medium'
                                            : 'bg-ivory-warm text-carbon'
                                    }`}
                                >
                                    {msg.content || (isStreaming ? 'Thinking...' : '')}
                                </div>

                                {projectRefs.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {projectRefs.map((ref) => (
                                            <button
                                                key={ref.id}
                                                type="button"
                                                onClick={() => handleOpenProject(ref.id)}
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-carbon text-bed-lit hover:bg-bottle hover:text-ivory font-mono text-xs font-semibold transition-colors cursor-pointer"
                                            >
                                                <span>Open {ref.label}</span>
                                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })}

                    {statusNotice && (
                        <div className="bg-bed-lit/35 border-l-4 border-vermilion px-4 py-3 text-sm text-carbon space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-bold uppercase tracking-wider text-vermilion">
                                    {statusNotice.code === 'NO_API_KEYS'
                                        ? 'Assistant Standby · API Keys Pending'
                                        : `Dispatch Notice · ${statusNotice.code}`}
                                </span>
                            </div>
                            <p className="text-ink-primary font-medium leading-snug">
                                {statusNotice.message}
                            </p>
                            <div className="flex flex-wrap gap-2 pt-0.5">
                                <a
                                    href="mailto:adarshakk1234@gmail.com"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-carbon text-ivory hover:bg-carbon-slate font-mono text-xs font-semibold"
                                >
                                    <Mail className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                                    <span>Email Adarsha</span>
                                </a>
                                <a
                                    href="https://wa.me/918921740826?text=Hi%20Adarsha%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-bottle text-ivory hover:bg-carbon font-mono text-xs font-semibold"
                                >
                                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>WhatsApp</span>
                                </a>
                                <a
                                    href="/Adarsha_.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ivory text-carbon hover:bg-carbon hover:text-ivory font-mono text-xs font-semibold"
                                >
                                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Resume PDF</span>
                                </a>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Composer */}
                <form
                    onSubmit={handleFormSubmit}
                    className="bg-ivory-warm border-t-2 border-carbon px-4 sm:px-6 py-3.5 shrink-0"
                >
                    <div className="flex items-end gap-2.5">
                        <div className="flex-1">
                            <label htmlFor="portfolio-assistant-input" className="sr-only">
                                Ask a question about Adarsha K K
                            </label>
                            <textarea
                                id="portfolio-assistant-input"
                                ref={inputRef}
                                rows={2}
                                maxLength={MAX_INPUT_CHARS}
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' && !event.shiftKey) {
                                        event.preventDefault()
                                        submitMessage(input)
                                    }
                                }}
                                placeholder="Ask about Scritur, FastAPI/Django, LLM pipelines, or hiring availability..."
                                className="w-full resize-none bg-ivory text-carbon placeholder:text-ink-secondary px-3 py-2 text-sm border-[1.5px] border-carbon focus:outline-none focus:bg-white"
                            />
                        </div>

                        {isStreaming ? (
                            <button
                                type="button"
                                onClick={stopStreaming}
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-vermilion text-ivory font-display font-bold uppercase tracking-wider text-sm cursor-pointer shrink-0"
                            >
                                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Stop</span>
                            </button>
                        ) : (
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-carbon text-ivory hover:bg-bottle disabled:opacity-40 font-display font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer shrink-0"
                            >
                                <Send className="w-3.5 h-3.5 text-bed-lit" aria-hidden="true" />
                                <span>Send</span>
                            </button>
                        )}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between font-mono text-xs text-ink-secondary tabular-nums">
                        <span>Grounded on portfolio facts · Groq + OpenRouter</span>
                        <span>{input.length}/{MAX_INPUT_CHARS}</span>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    )
}

export default PortfolioAssistant
