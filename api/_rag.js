import { CORE_IDENTITY_BRIEF, KNOWLEDGE_CHUNKS } from './_knowledgeBase.js'

const STOP_WORDS = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'could', 'did',
    'do', 'does', 'for', 'from', 'has', 'have', 'he', 'her', 'here', 'him',
    'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'me', 'more',
    'my', 'of', 'on', 'or', 'our', 'please', 'she', 'should', 'so', 'some',
    'tell', 'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they',
    'this', 'to', 'us', 'was', 'we', 'what', 'when', 'where', 'which', 'who',
    'why', 'will', 'with', 'would', 'you', 'your', 'about', 'adarsha', 'kk',
])

const QUERY_EXPANSIONS = {
    agent: ['voiceops', 'hackblr', 'lead-brain', 'scritur', 'gemini', 'qdrant', 'vapi', 'llm'],
    agents: ['voiceops', 'hackblr', 'lead-brain', 'scritur', 'gemini', 'qdrant', 'vapi', 'llm'],
    agentic: ['voiceops', 'hackblr', 'lead-brain', 'workflow', 'llm'],
    voice: ['voiceops', 'hackblr', 'vapi', 'gemini', 'royal epic'],
    chatbot: ['scritur', 'lead-brain', 'voiceops', 'rag'],
    current: ['royal epic', 'status', 'now', 'availability', 'scritur'],
    currently: ['royal epic', 'status', 'now', 'availability'],
    status: ['current', 'royal epic', 'availability', 'hire'],
    job: ['royal epic', 'edubricz', 'hire', 'availability'],
    work: ['royal epic', 'edubricz', 'projects', 'github'],
    working: ['royal epic', 'scritur', 'current', 'status'],
    hire: ['availability', 'contact', 'email', 'whatsapp', 'resume', 'contract'],
    hiring: ['availability', 'contact', 'email', 'whatsapp', 'resume'],
    contract: ['availability', 'freelance', 'contact', 'royal epic'],
    freelance: ['availability', 'contract', 'contact'],
    github: ['voiceops', 'lead-brain', 'globalnews-api', 'agencydesk', 'credai', 'conf-apply', 'paystream', 'bcs'],
    repos: ['github', 'agencydesk', 'lead-brain', 'globalnews-api', 'healthcare', 'reciept', 'music-cataloger'],
    repositories: ['github', 'agencydesk', 'lead-brain', 'globalnews-api', 'healthcare', 'reciept'],
    backend: ['fastapi', 'django', 'express', 'spring boot', 'postgresql', 'agencydesk', 'healthcare', 'host'],
    database: ['postgresql', 'mysql', 'mongodb', 'supabase', 'chromadb', 'qdrant', 'sqlite'],
    databases: ['postgresql', 'mysql', 'mongodb', 'supabase', 'chromadb', 'qdrant'],
    cloud: ['aws', 'ec2', 's3', 'rds', 'docker', 'host', 'nginx', 'cloudflare'],
    devops: ['docker', 'aws', 'github actions', 'nginx', 'terminal-calci', 'host'],
    mobile: ['react native', 'expo', 'android', 'globalnews-api', 'royal epic', 'salestracking'],
    android: ['react native', 'expo', 'royal epic', 'globalnews-api'],
    research: ['gm-unet', 'tumor', 'mri', 'ijsrem', 'publication'],
    paper: ['ijsrem', 'tumor', 'gm-unet', 'research'],
    education: ['pesitm', 'cgpa', 'certifications', 'aws', 'ibm'],
    certifications: ['aws', 'ibm', 'coursera', 'infosys', 'pesitm'],
    java: ['spring boot', 'music-cataloger', 'terminal-calci'],
    demo: ['scritur', 'salestracking', 'recruiter-risk', 'live', 'portfolio'],
    demos: ['scritur', 'salestracking', 'recruiter-risk', 'live', 'portfolio'],
    live: ['scritur', 'salestracking', 'recruiter-risk', 'portfolio'],
    portfolio: ['fportfolio', 'three.js', 'lenis', 'vite', 'react'],
}

export function tokenize(text) {
    if (typeof text !== 'string' || !text) return []
    return text
        .toLowerCase()
        .replace(/[^a-z0-9.+#/-]+/g, ' ')
        .split(/\s+/)
        .map((token) => token.replace(/^[./-]+|[./-]+$/g, ''))
        .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
}

function expandTokens(tokens) {
    const weighted = new Map()
    for (const token of tokens) {
        weighted.set(token, (weighted.get(token) || 0) + 1)
        const aliases = QUERY_EXPANSIONS[token]
        if (aliases) {
            for (const alias of aliases) {
                for (const sub of tokenize(alias)) {
                    weighted.set(sub, (weighted.get(sub) || 0) + 0.55)
                }
            }
        }
    }
    return weighted
}

function buildChunkIndex(chunks) {
    const docFreq = new Map()
    const indexed = chunks.map((chunk) => {
        const titleTokens = new Set(tokenize(chunk.title))
        const tagTokens = new Set(chunk.tags.flatMap((t) => tokenize(t)))
        const aliasTokens = new Set(chunk.aliases.flatMap((a) => tokenize(a)))
        const bodyTokens = tokenize(chunk.content)
        const bodyTf = new Map()
        for (const t of bodyTokens) {
            bodyTf.set(t, (bodyTf.get(t) || 0) + 1)
        }

        const uniqueTerms = new Set([
            ...titleTokens,
            ...tagTokens,
            ...aliasTokens,
            ...bodyTf.keys(),
        ])
        for (const term of uniqueTerms) {
            docFreq.set(term, (docFreq.get(term) || 0) + 1)
        }

        return {
            chunk,
            titleTokens,
            tagTokens,
            aliasTokens,
            bodyTf,
            bodyLen: Math.max(bodyTokens.length, 1),
            searchableText: `${chunk.title} ${chunk.tags.join(' ')} ${chunk.aliases.join(' ')} ${chunk.content}`.toLowerCase(),
        }
    })

    const totalDocs = chunks.length
    const avgLen = indexed.reduce((sum, item) => sum + item.bodyLen, 0) / Math.max(totalDocs, 1)
    return { indexed, docFreq, totalDocs, avgLen }
}

const INDEX = buildChunkIndex(KNOWLEDGE_CHUNKS)

function scoreQueryTermMap(queryMap, rawQueryText) {
    const scores = new Map()
    const lowerQuery = rawQueryText.toLowerCase()

    for (const entry of INDEX.indexed) {
        let score = 0

        for (const [term, queryWeight] of queryMap.entries()) {
            const df = INDEX.docFreq.get(term) || 0
            if (df === 0) continue
            const idf = Math.log(1 + (INDEX.totalDocs - df + 0.5) / (df + 0.5))

            if (entry.tagTokens.has(term)) {
                score += 4.2 * idf * queryWeight
            }
            if (entry.titleTokens.has(term)) {
                score += 3.2 * idf * queryWeight
            }
            if (entry.aliasTokens.has(term)) {
                score += 2.6 * idf * queryWeight
            }
            const tf = entry.bodyTf.get(term) || 0
            if (tf > 0) {
                const k1 = 1.2
                const b = 0.65
                const norm = tf + k1 * (1 - b + b * (entry.bodyLen / INDEX.avgLen))
                score += ((tf * (k1 + 1)) / norm) * idf * queryWeight
            }
        }

        // Exact phrase bonus for multi-word tags/aliases like "lead brain", "royal epic", "pine labs"
        for (const phrase of [...entry.chunk.tags, ...entry.chunk.aliases]) {
            if (phrase.includes(' ') && lowerQuery.includes(phrase.toLowerCase())) {
                score += 6.0
            }
        }

        scores.set(entry.chunk.id, score)
    }

    return scores
}

/**
 * Retrieve top-k relevant knowledge chunks for a conversation.
 * Weights the latest user message highest and lightly includes prior user turns
 * so follow-up questions preserve entity context.
 */
export function retrieveKnowledge(messages = [], { topK = 5 } = {}) {
    const userMessages = messages
        .filter((m) => m && m.role === 'user' && typeof m.content === 'string')
        .map((m) => m.content.trim())
        .filter(Boolean)

    if (userMessages.length === 0) {
        return KNOWLEDGE_CHUNKS.slice(0, topK)
    }

    const latestQuery = userMessages[userMessages.length - 1]
    const priorQueries = userMessages.slice(-3, -1).join(' ')

    const latestMap = expandTokens(tokenize(latestQuery))
    const combinedScores = scoreQueryTermMap(latestMap, latestQuery)

    if (priorQueries) {
        const priorMap = expandTokens(tokenize(priorQueries))
        const priorScores = scoreQueryTermMap(priorMap, priorQueries)
        for (const [id, priorScore] of priorScores.entries()) {
            combinedScores.set(id, (combinedScores.get(id) || 0) + priorScore * 0.3)
        }
    }

    const ranked = [...INDEX.indexed]
        .map((entry) => ({
            chunk: entry.chunk,
            score: combinedScores.get(entry.chunk.id) || 0,
        }))
        .sort((a, b) => b.score - a.score)

    // Ensure a fallback breadth if query is very generic (e.g., "Hi", "Who is Adarsha?")
    const maxScore = ranked[0]?.score ?? 0
    if (maxScore < 1.5) {
        const defaultIds = [
            'current-status-availability',
            'proj-scritur',
            'proj-royal-epic',
            'proj-host',
            'gh-ai-agents-voiceops-leadbrain',
        ]
        return defaultIds
            .map((id) => KNOWLEDGE_CHUNKS.find((c) => c.id === id))
            .filter(Boolean)
            .slice(0, topK)
    }

    return ranked.slice(0, topK).map((item) => item.chunk)
}

export { CORE_IDENTITY_BRIEF }
