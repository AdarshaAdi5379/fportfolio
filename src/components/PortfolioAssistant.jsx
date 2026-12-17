import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePresence } from '../hooks/usePresence'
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
    'Current role & hiring status?',
    'AI agents & Scritur RAG?',
    'Backend, AWS & ERP scale?',
    'Live demos & GitHub work?',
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
        'Hi! Ask me about Adarsha K K — his current role at Royal Epic, Scritur AI, VoiceOps & GitHub builds, AWS/Docker systems, or hiring availability.',
}

const MAX_INPUT_CHARS = 500

function cleanInlineProjectTags(text) {
    return text
        .replace(/\s*\(#project=[a-z0-9-]+\)/gi, '')
        .replace(/\s*#project=[a-z0-9-]+/gi, '')
}

function renderInlineTokens(text) {
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s),]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
    const parts = text.split(tokenRegex)

    return parts.map((part, idx) => {
        if (!part) return null
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
                <strong key={idx} className="font-semibold text-carbon">
                    {part.slice(2, -2)}
                </strong>
            )
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return (
                <code
                    key={idx}
                    className="font-mono text-[12px] bg-ivory px-1.5 py-0.5 border border-carbon/20 text-carbon"
                >
                    {part.slice(1, -1)}
                </code>
            )
        }
        const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/)
        if (mdLink) {
            return (
                <a
                    key={idx}
                    href={mdLink[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-vermilion hover:text-carbon"
                >
                    {mdLink[1]}
                </a>
            )
        }
        if (/^https?:\/\//.test(part)) {
            const cleanUrl = part.replace(/[.,;:!?]+$/, '')
            const trailing = part.slice(cleanUrl.length)
            return (
                <span key={idx}>
                    <a
                        href={cleanUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-mono text-xs text-vermilion hover:text-carbon break-all"
                    >
                        {cleanUrl.replace(/^https?:\/\//, '')}
                    </a>
                    {trailing}
                </span>
            )
        }
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
            return (
                <a
                    key={idx}
                    href={`mailto:${part}`}
                    className="underline font-medium text-vermilion hover:text-carbon"
                >
                    {part}
                </a>
            )
        }
        return <span key={idx}>{part}</span>
    })
}

function FormattedAssistantContent({ content, isStreaming }) {
    if (!content) {
        return <span>{isStreaming ? 'Thinking...' : ''}</span>
    }

    const cleaned = cleanInlineProjectTags(content)
    const lines = cleaned.split(/\r?\n/)
    const blocks = []
    let listItems = []
    let listType = null

    const flushList = () => {
        if (listItems.length > 0) {
            blocks.push({ type: listType, items: listItems })
            listItems = []
            listType = null
        }
    }

    for (const rawLine of lines) {
        const trimmed = rawLine.trim()
        if (!trimmed) {
            flushList()
            continue
        }
        const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/)
        const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/)
        if (bulletMatch) {
            if (listType && listType !== 'ul') flushList()
            listType = 'ul'
            listItems.push(bulletMatch[1])
        } else if (orderedMatch) {
            if (listType && listType !== 'ol') flushList()
            listType = 'ol'
            listItems.push(orderedMatch[1])
        } else {
            flushList()
            const headingClean = trimmed.replace(/^#{1,4}\s+/, '')
            blocks.push({ type: 'p', text: headingClean })
        }
    }
    flushList()

    return (
        <div className="space-y-2.5">
            {blocks.map((block, idx) => {
                if (block.type === 'ul') {
                    return (
                        <ul key={idx} className="space-y-1.5 pl-1">
                            {block.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 bg-bottle shrink-0" aria-hidden="true" />
                                    <span>{renderInlineTokens(item)}</span>
                                </li>
                            ))}
                        </ul>
                    )
                }
                if (block.type === 'ol') {
                    return (
                        <ol key={idx} className="space-y-1.5 pl-1">
                            {block.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-2">
                                    <span className="font-mono text-xs font-semibold text-vermilion mt-0.5 shrink-0 tabular-nums">
                                        {itemIdx + 1}.
                                    </span>
                                    <span>{renderInlineTokens(item)}</span>
                                </li>
                            ))}
                        </ol>
                    )
                }
                return <p key={idx}>{renderInlineTokens(block.text)}</p>
            })}
        </div>
    )
}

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
    const [statusNotice, setStatusNotice] = useState(null)
    const presence = usePresence(isOpen, 250)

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
        onClose?.()
    }, [onClose])

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
                abortControllerRef.current = null
            }
        }
    }, [])

    useEffect(() => {
        if (!isOpen) return undefined

        previousFocusRef.current = document.activeElement
        inputRef.current?.focus({ preventScroll: true })

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                handleClose()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            if (
                previousFocusRef.current &&
                typeof previousFocusRef.current.focus === 'function'
            ) {
                previousFocusRef.current.focus()
            }
        }
    }, [isOpen, handleClose])

    useEffect(() => {
        if (!isOpen) return
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' })
    }, [isOpen, messages, statusNotice, isStreaming])

    const handleReset = () => {
        stopStreaming()
        setMessages([INITIAL_ASSISTANT_MESSAGE])
        setStatusNotice(null)
        setInput('')
        inputRef.current?.focus()
    }

    const handleOpenProject = (projectId) => {
        handleClose()
        if (window.location.pathname !== '/') return window.location.assign(`/projects/${projectId}`)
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
                        if (typeof parsed.delta === 'string') {
                            setMessages((prev) =>
                                prev.map((msg) =>
                                    msg.id === assistantId
                                        ? { ...msg, content: msg.content + parsed.delta }
                                        : msg
                                )
                            )
                        } else if (parsed.error) {
                            setMessages((prev) =>
                                prev.filter((msg) => msg.id !== assistantId || msg.content.trim().length > 0)
                            )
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

    const statusBadgeText =
        statusNotice?.code === 'NO_API_KEYS' ? 'STANDBY' : 'ONLINE'

    return createPortal(
        <div
            ref={modalRef}
            role="dialog"
            aria-modal="false"
            aria-hidden={!isOpen || undefined}
            inert={!isOpen ? '' : undefined}
            aria-labelledby="portfolio-assistant-title"
            data-lenis-prevent
            data-state={presence.dataState}
            className="fluid-assistant fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-[55] w-auto sm:w-[420px] md:w-[440px] h-[min(78dvh,600px)] bg-ivory border-2 border-carbon flex flex-col overflow-hidden"
        >
            {/* Carbon Header */}
            <div className="bg-carbon text-ivory px-4 py-3 border-b-2 border-carbon flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                    <MessageSquare className="w-4 h-4 text-bed-lit shrink-0" aria-hidden="true" />
                    <h2
                        id="portfolio-assistant-title"
                        className="font-display font-extrabold uppercase tracking-[-0.01em] text-base sm:text-lg text-ivory truncate"
                    >
                        Ask AI · Adarsha
                    </h2>
                    <span
                        className={`hidden sm:inline-block font-mono text-[11px] font-semibold px-2 py-0.5 tabular-nums shrink-0 ${
                            statusNotice?.code === 'NO_API_KEYS'
                                ? 'bg-vermilion text-ivory'
                                : 'bg-bottle text-ivory'
                        }`}
                    >
                        {statusBadgeText}
                    </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                    <button
                        type="button"
                        onClick={handleReset}
                        aria-label="Clear chat session"
                        title="Clear chat session"
                        className="inline-flex items-center gap-1 px-2 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ivory/80 hover:text-ivory hover:bg-carbon-slate transition-colors cursor-pointer"
                    >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clear</span>
                    </button>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={handleClose}
                        aria-label="Minimize AI assistant"
                        title="Minimize (keeps chat)"
                        className="p-1.5 bg-carbon-slate text-ivory hover:bg-vermilion transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                </div>
            </div>

                {/* Quick Prompts Strip (2-column adjacent grid) */}
                <div className="bg-ivory-warm border-b-[1.5px] border-carbon px-3.5 py-2 shrink-0">
                    <div className="grid grid-cols-2 gap-1.5">
                        {QUICK_PROMPTS.map((prompt) => (
                            <button
                                key={prompt}
                                type="button"
                                disabled={isStreaming}
                                onClick={() => submitMessage(prompt)}
                                className="px-2.5 py-1.5 bg-ivory hover:bg-carbon hover:text-ivory text-carbon text-[11px] font-medium transition-colors disabled:opacity-50 cursor-pointer text-left leading-tight border border-carbon/20 truncate"
                                title={prompt}
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message Feed */}
                <div
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
                    aria-live="polite"
                >
                    {messages.map((msg) => {
                        const isUser = msg.role === 'user'
                        const projectRefs = isUser ? [] : extractProjectRefs(msg.content)

                        return (
                            <div
                                key={msg.id}
                                className={`${msg.id !== 'welcome' ? 'chat-msg-enter ' : ''}flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                            >
                                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-secondary mb-1">
                                    {isUser ? 'Visitor' : 'Portfolio Assistant'}
                                </span>
                                <div
                                    className={`max-w-[90%] px-4 py-3 text-sm leading-relaxed ${
                                        isUser
                                            ? 'bg-carbon text-ivory font-medium whitespace-pre-wrap'
                                            : 'bg-ivory-warm text-carbon'
                                    }`}
                                >
                                    {isUser ? (
                                        msg.content
                                    ) : (
                                        <FormattedAssistantContent
                                            content={msg.content}
                                            isStreaming={isStreaming}
                                        />
                                    )}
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
                                    href="https://wa.me/918050790981?text=Hi%20Adarsha%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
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
                                className="w-full resize-none bg-ivory text-carbon px-3 py-2 text-sm border-[1.5px] border-carbon focus:outline-none focus:bg-white"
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

                    {input.length > 0 && (
                        <div className="mt-1 flex justify-end font-mono text-[11px] text-ink-secondary tabular-nums">
                            <span>{input.length}/{MAX_INPUT_CHARS}</span>
                        </div>
                    )}
                </form>
            </div>,
        document.body
    )
}

export default PortfolioAssistant
