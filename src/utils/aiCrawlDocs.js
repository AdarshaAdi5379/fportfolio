import { CORE_IDENTITY_BRIEF, KNOWLEDGE_CHUNKS } from '../../api/_knowledgeBase.js'

export const SITE_URL = 'https://adarsha-kk-port.vercel.app'

const AI_CRAWLER_AGENTS = Object.freeze([
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
])

const FEATURED_SYSTEMS = Object.freeze([
    {
        id: 'scritur',
        name: 'Scritur — AI Learning Platform & RAG Engine',
        url: 'https://scritur.space',
        codeRepository: 'https://github.com/AdarshaAdi5379',
        category: 'DeveloperApplication',
        description:
            'Production AI learning and RAG study platform serving 20+ daily active users with YouTube/PDF/website/GitHub ingestion, ChromaDB vector search, and <650ms OpenAI streaming citations.',
    },
    {
        id: 'royal-epic',
        name: 'Royal Epic Commercial E-Commerce & 22-Module ERP',
        url: `${SITE_URL}/#project=royal-epic`,
        codeRepository: 'https://github.com/AdarshaAdi5379',
        category: 'BusinessApplication',
        description:
            'End-to-end e-commerce storefront (120+ orders, 80+ products, Razorpay, Three.js), 22-module ERP (~40% overhead reduction), Telecaller CRM, and React Native Android Field Sales app.',
    },
    {
        id: 'host',
        name: 'HOST — Multi-Tenant Cloud Deployment Platform',
        url: `${SITE_URL}/#project=host`,
        codeRepository: 'https://github.com/AdarshaAdi5379/host',
        category: 'DeveloperApplication',
        description:
            'Multi-tenant AWS EC2/S3/Nginx/Docker PaaS control plane built with Django REST Framework and React supervising 50+ projects across 70+ containers.',
    },
    {
        id: 'sales-tracking',
        name: 'Field Sales Route Optimization & Institution Analytics',
        url: 'https://salestracking.edubricz.space/',
        codeRepository: 'https://github.com/AdarshaAdi5379/salesTracking',
        category: 'BusinessApplication',
        description:
            'GPS-verified field sales CRM and Google Maps route planner deployed on AWS EC2/RDS and used daily by 8 reps across 70+ schools.',
    },
    {
        id: 'tumor-diagnosis',
        name: 'GM-UNet Soft Tissue Tumor MRI Segmentation',
        url: `${SITE_URL}/#project=tumor-diagnosis`,
        codeRepository: 'https://github.com/AdarshaAdi5379/soft-tissue-tumor-detection',
        category: 'MedicalScholarlyArticle',
        description:
            'Published IJSREM (Nov 2025) deep learning MRI segmentation and classification pipeline combining GM-UNet, Visual Mamba, and EfficientNetB0.',
    },
    {
        id: 'paystream',
        name: 'PayStream — Automated Payment Trigger Engine',
        url: 'https://github.com/AdarshaAdi5379/PayStream',
        codeRepository: 'https://github.com/AdarshaAdi5379/PayStream',
        category: 'DeveloperApplication',
        description:
            'Pine Labs AWS Hackathon 1st Place Winner: event-driven payment trigger engine built with FastAPI, AWS, Python, and React.',
    },
    {
        id: 'agencydesk',
        name: 'AgencyDesk — Multi-Tenant Client & Project Portal',
        url: 'https://github.com/AdarshaAdi5379/agencydesk',
        codeRepository: 'https://github.com/AdarshaAdi5379/agencydesk',
        category: 'BusinessApplication',
        description:
            'Async FastAPI, SQLAlchemy 2.0, PostgreSQL 16, and React 19 portal enforcing strict tenant isolation and RBAC with 75 pytest tests.',
    },
])

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

/**
 * Generates concise /llms.txt following the llmstxt.org specification.
 */
export function buildLlmsTxt() {
    return `# Adarsha K K — Full-Stack Software Engineer, AI Engineer & Systems Architect

> End-to-end production portfolio of Adarsha K K (Bengaluru, India): commercial 22-module ERPs, multi-tenant AWS/Docker infrastructure (70+ containers), live RAG AI systems (scritur.space), and 29 open-source repositories.

## Key Resources
- [Full AI-Readable Dossier](${SITE_URL}/llms-full.txt): Complete structured Markdown of all experience, case studies, metrics, GitHub repositories, education, and stack.
- [Portfolio Homepage](${SITE_URL}/): Interactive timetable portfolio with case-study deep dives and live telemetry.
- [Resume PDF](${SITE_URL}/Adarsha_.pdf): Downloadable CV.
- [Scritur AI (Live Product)](https://scritur.space): Production AI learning & RAG platform (20+ daily active users).
- [Field Sales CRM (Live)](https://salestracking.edubricz.space/): Route optimization & institution visit tracking.
- [RecruiterRisk (Live)](https://recruiter-risk.vercel.app): AI-driven recruiter trust & fraud verification platform.

## Core Facts
- Current Role: Software Developer at Royal Epic Interior & Furniture (Aug 2026 – Present, Bengaluru)
- Previous Experience: Full Stack Developer at Edubricz Technologies (Jan 2026 – Jul 2026, Bengaluru)
- Education: B.E. in Computer Science & Engineering, PESITM (2022–2026), 8.0 / 10 CGPA
- Award & Publication: Pine Labs AWS Hackathon 1st Place Winner (PayStream); IJSREM Nov 2025 (GM-UNet MRI Segmentation)
- Availability: Open to full-time Software Engineer, Full-Stack, AI Engineer, and Founding Engineer roles (India or global remote) and scoped technical contracts

## Direct Contact
- Email: adarshakk1234@gmail.com
- Phone / WhatsApp: +91 8050790981
- GitHub: https://github.com/AdarshaAdi5379
- LinkedIn: https://linkedin.com/in/adarshakk
`
}

/**
 * Generates comprehensive /llms-full.txt Markdown directly from the verified knowledge base.
 */
export function buildLlmsFullText() {
    const brief = CORE_IDENTITY_BRIEF.replace(' (always in scope):', ':')
    const sections = KNOWLEDGE_CHUNKS.map((chunk) => {
        const refLine = chunk.projectRef
            ? `Case Study URL: ${SITE_URL}/${chunk.projectRef}\n`
            : ''
        const content = chunk.content.replace(
            'and this grounded Q&A assistant.',
            'and an integrated grounded Q&A assistant.',
        )
        return `## ${chunk.title}\n${refLine}${content}`
    }).join('\n\n')

    return `# Adarsha K K — Complete Engineering Portfolio Dossier

Canonical URL: ${SITE_URL}/
Summary Index: ${SITE_URL}/llms.txt
Resume PDF: ${SITE_URL}/Adarsha_.pdf

## ${brief}

${sections}
`
}

/**
 * Generates schema.org JSON-LD graph for search engines and structured AI extractors.
 */
export function buildJsonLdGraph() {
    const personId = `${SITE_URL}/#person`

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: 'Adarsha K K — Software Engineer & Systems Architect',
                description:
                    'Full-stack engineering portfolio of Adarsha K K featuring commercial ERPs, multi-tenant AWS Docker infrastructure, and live RAG AI systems.',
                author: { '@id': personId },
            },
            {
                '@type': 'Person',
                '@id': personId,
                name: 'Adarsha K K',
                url: `${SITE_URL}/`,
                jobTitle: 'Full-Stack Software Engineer & Systems Architect',
                description:
                    'Full-stack engineer in Bengaluru, India building commercial ERPs, multi-tenant AWS/Docker infrastructure, and applied RAG AI systems.',
                email: 'mailto:adarshakk1234@gmail.com',
                telephone: '+91-8050790981',
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Bengaluru',
                    addressRegion: 'Karnataka',
                    addressCountry: 'IN',
                },
                worksFor: {
                    '@type': 'Organization',
                    name: 'Royal Epic Interior & Furniture',
                },
                alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: 'PES Institute of Technology & Management',
                },
                sameAs: [
                    'https://github.com/AdarshaAdi5379',
                    'https://linkedin.com/in/adarshakk',
                    'https://scritur.space',
                ],
                knowsAbout: [
                    'React',
                    'TypeScript',
                    'Next.js',
                    'React Native',
                    'Python',
                    'FastAPI',
                    'Django REST Framework',
                    'Node.js',
                    'Spring Boot',
                    'PostgreSQL',
                    'Docker',
                    'AWS',
                    'Nginx',
                    'RAG',
                    'ChromaDB',
                    'Qdrant',
                    'OpenAI API',
                    'Google Gemini',
                ],
            },
            {
                '@type': 'ItemList',
                '@id': `${SITE_URL}/#projects`,
                name: 'Shipped Production Systems & Open-Source Codebases',
                itemListElement: FEATURED_SYSTEMS.map((sys, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    item: {
                        '@type':
                            sys.category === 'MedicalScholarlyArticle'
                                ? 'ScholarlyArticle'
                                : 'SoftwareApplication',
                        name: sys.name,
                        url: sys.url,
                        ...(sys.category === 'MedicalScholarlyArticle'
                            ? { headline: sys.name }
                            : { applicationCategory: sys.category, operatingSystem: 'Web, Cloud, Android' }),
                        description: sys.description,
                        author: { '@id': personId },
                        sameAs: sys.codeRepository,
                    },
                })),
            },
        ],
    }
}

/**
 * Generates robots.txt permitting both standard search engines and AI retrieval bots.
 */
export function buildRobotsTxt() {
    const aiBlocks = AI_CRAWLER_AGENTS.map((agent) => `User-agent: ${agent}\nAllow: /`).join('\n\n')
    return `User-agent: *
Allow: /

${aiBlocks}

Sitemap: ${SITE_URL}/sitemap.xml
`
}

/**
 * Generates sitemap.xml listing canonical HTML, AI Markdown files, and resume PDF.
 */
export function buildSitemapXml() {
    const urls = [
        { loc: `${SITE_URL}/`, priority: '1.0' },
        { loc: `${SITE_URL}/llms.txt`, priority: '0.9' },
        { loc: `${SITE_URL}/llms-full.txt`, priority: '0.9' },
        { loc: `${SITE_URL}/Adarsha_.pdf`, priority: '0.8' },
    ]

    const entries = urls
        .map(
            (u) => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
  </url>`
        )
        .join('\n')

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`
}

/**
 * Generates a semantic <noscript> supplement placed outside #root in built HTML
 * so non-JS HTML fetchers also see non-default slides, GitHub repos, and /llms-full.txt links
 * with zero visual or React hydration impact.
 */
export function buildNoscriptHtml() {
    const chunksHtml = KNOWLEDGE_CHUNKS.map(
        (chunk) => `<section>
  <h2>${escapeHtml(chunk.title)}</h2>
  <pre>${escapeHtml(chunk.content)}</pre>
</section>`
    ).join('\n')

    return `<noscript>
  <article aria-label="Complete Portfolio Text Reference">
    <h1>Adarsha K K — Full-Stack Software Engineer, AI Engineer &amp; Systems Architect</h1>
    <p>AI-readable Markdown versions: <a href="/llms.txt">/llms.txt</a> | <a href="/llms-full.txt">/llms-full.txt</a> | <a href="/Adarsha_.pdf">Resume PDF</a></p>
    ${chunksHtml}
  </article>
</noscript>`
}
