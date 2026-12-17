import { CORE_IDENTITY_BRIEF, KNOWLEDGE_CHUNKS } from '../../api/_knowledgeBase.js'
import {
    ENTITY_IDS,
    INDEXABLE_ROUTES,
    PAGE_METADATA,
    PERSON_IDENTITY,
    SITE_URL,
    SOCIAL_PROFILES,
} from '../config/seo.js'

export { SITE_URL }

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
        url: SOCIAL_PROFILES.scritur,
        codeRepository: SOCIAL_PROFILES.github,
        category: 'DeveloperApplication',
        description:
            'Production AI learning and RAG study platform serving 20+ daily active users with YouTube/PDF/website/GitHub ingestion, ChromaDB vector search, and <650ms OpenAI streaming citations.',
    },
    {
        id: 'royal-epic',
        name: 'Royal Epic Commercial E-Commerce & 22-Module ERP',
        url: `${SITE_URL}/projects/royal-epic`,
        codeRepository: SOCIAL_PROFILES.github,
        category: 'BusinessApplication',
        description:
            'End-to-end e-commerce storefront (120+ orders, 80+ products, Razorpay, Three.js), 22-module ERP (~40% overhead reduction), Telecaller CRM, and React Native Android Field Sales app.',
    },
    {
        id: 'host',
        name: 'HOST — Multi-Tenant Cloud Deployment Platform',
        url: `${SITE_URL}/projects/host`,
        codeRepository: `${SOCIAL_PROFILES.github}/host`,
        category: 'DeveloperApplication',
        description:
            'Multi-tenant AWS EC2/S3/Nginx/Docker PaaS control plane built with Django REST Framework and React supervising 50+ projects across 70+ containers.',
    },
    {
        id: 'sales-tracking',
        name: 'Field Sales Route Optimization & Institution Analytics',
        url: SOCIAL_PROFILES.salesTracking,
        codeRepository: `${SOCIAL_PROFILES.github}/salesTracking`,
        category: 'BusinessApplication',
        description:
            'GPS-verified field sales CRM and Google Maps route planner deployed on AWS EC2/RDS and used daily by 8 reps across 70+ schools.',
    },
    {
        id: 'tumor-diagnosis',
        name: 'GM-UNet Soft Tissue Tumor MRI Segmentation',
        url: `${SITE_URL}/projects/tumor-diagnosis`,
        codeRepository: `${SOCIAL_PROFILES.github}/soft-tissue-tumor-detection`,
        category: 'MedicalScholarlyArticle',
        description:
            'Published IJSREM (Nov 2025) deep learning MRI segmentation and classification pipeline combining GM-UNet, Visual Mamba, and EfficientNetB0.',
    },
    {
        id: 'paystream',
        name: 'PayStream — Automated Payment Trigger Engine',
        url: `${SOCIAL_PROFILES.github}/PayStream`,
        codeRepository: `${SOCIAL_PROFILES.github}/PayStream`,
        category: 'DeveloperApplication',
        description:
            'Pine Labs AWS Hackathon 1st Place Winner: event-driven payment trigger engine built with FastAPI, AWS, Python, and React.',
    },
    {
        id: 'agencydesk',
        name: 'AgencyDesk — Multi-Tenant Client & Project Portal',
        url: `${SOCIAL_PROFILES.github}/agencydesk`,
        codeRepository: `${SOCIAL_PROFILES.github}/agencydesk`,
        category: 'BusinessApplication',
        description:
            'Async FastAPI, SQLAlchemy 2.0, PostgreSQL 16, and React 19 portal enforcing strict tenant isolation and RBAC with 75 pytest tests.',
    },
])

export function escapeHtml(text) {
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
function publishedPages() {
    return INDEXABLE_ROUTES.map(route => `- [${route.breadcrumbLabel}](${route.canonical})`).join('\n')
}

export function buildLlmsTxt() {
    return `# ${PERSON_IDENTITY.name} — ${PERSON_IDENTITY.jobTitle}

> End-to-end production portfolio of ${PERSON_IDENTITY.name} (${PERSON_IDENTITY.address.locality}, India): commercial 22-module ERPs, multi-tenant AWS/Docker infrastructure (70+ containers), live RAG AI systems (scritur.space), and 29 open-source repositories.

## Key Resources
- [Full AI-Readable Dossier](${SITE_URL}/llms-full.txt): Complete structured Markdown of all experience, case studies, metrics, GitHub repositories, education, and stack.
- [Portfolio Homepage](${SITE_URL}/): Interactive timetable portfolio with case-study deep dives and live telemetry.
- [Resume PDF](${SITE_URL}${PERSON_IDENTITY.resumePath}): Downloadable CV.
- [Scritur AI (Live Product)](${SOCIAL_PROFILES.scritur}): Production AI learning & RAG platform (20+ daily active users).
- [Field Sales CRM (Live)](${SOCIAL_PROFILES.salesTracking}): Route optimization & institution visit tracking.
- [RecruiterRisk (Live)](${SOCIAL_PROFILES.recruiterRisk}): AI-driven recruiter trust & fraud verification platform.

## Portfolio pages\n\n${publishedPages()}\n\n## Core Facts
- Current Role: ${PERSON_IDENTITY.currentEmployer.role} at ${PERSON_IDENTITY.currentEmployer.name} (Aug 2026 – Present, ${PERSON_IDENTITY.address.locality})
- Previous Experience: ${PERSON_IDENTITY.pastEmployers[0].role} at ${PERSON_IDENTITY.pastEmployers[0].name} (Jan 2026 – Jul 2026, ${PERSON_IDENTITY.address.locality})
- Education: ${PERSON_IDENTITY.education.degree}, PESITM (${PERSON_IDENTITY.education.startDate}–${PERSON_IDENTITY.education.endDate}), 8.0 / 10 CGPA
- Award & Publication: Pine Labs AWS Hackathon 1st Place Winner (PayStream); IJSREM Nov 2025 (GM-UNet MRI Segmentation)
- Availability: Open to full-time Software Engineer, Full-Stack, AI Engineer, and Founding Engineer roles (India or global remote) and scoped technical contracts

## Direct Contact
- Email: ${PERSON_IDENTITY.email}
- Phone / WhatsApp: ${PERSON_IDENTITY.displayPhone}
- GitHub: ${SOCIAL_PROFILES.github}
- LinkedIn: ${SOCIAL_PROFILES.linkedin}
`
}

/**
 * Generates comprehensive /llms-full.txt Markdown directly from the verified knowledge base.
 */
export function buildLlmsFullText() {
    const brief = CORE_IDENTITY_BRIEF.replace(' (always in scope):', ':')
    const sections = KNOWLEDGE_CHUNKS.map((chunk) => {
        const refLine = chunk.projectRef
            ? `Case Study URL: ${SITE_URL}/projects/${chunk.projectRef.slice('#project='.length)}\n`
            : ''
        const content = chunk.content.replace(
            'and this grounded Q&A assistant.',
            'and an integrated grounded Q&A assistant.',
        )
        return `## ${chunk.title}\n${refLine}${content}`
    }).join('\n\n')

    return `# ${PERSON_IDENTITY.name} — Complete Engineering Portfolio Dossier

Canonical URL: ${SITE_URL}/
Summary Index: ${SITE_URL}/llms.txt
Resume PDF: ${SITE_URL}${PERSON_IDENTITY.resumePath}

## Portfolio pages\n\n${publishedPages()}\n\n## ${brief}

${sections}
`
}

/**
 * Generates schema.org JSON-LD graph with WebSite, ProfilePage, Person, and ItemList using consistent entity IDs.
 */
export function buildJsonLdGraph({ dateModified } = {}) {
    const { website, profilePage, person, projects } = ENTITY_IDS

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': website,
                url: `${SITE_URL}/`,
                name: PAGE_METADATA.home.title,
                description: PAGE_METADATA.home.description,
                inLanguage: 'en',
                author: { '@id': person },
                publisher: { '@id': person },
            },
            {
                '@type': 'ProfilePage',
                '@id': profilePage,
                url: `${SITE_URL}/`,
                name: PAGE_METADATA.home.title,
                description: PAGE_METADATA.home.description,
                inLanguage: 'en',
                isPartOf: { '@id': website },
                mainEntity: { '@id': person },
                about: { '@id': person },
                hasPart: { '@id': projects },
                ...(dateModified ? { dateModified } : {}),
            },
            {
                '@type': 'Person',
                '@id': person,
                name: PERSON_IDENTITY.name,
                givenName: PERSON_IDENTITY.givenName,
                familyName: PERSON_IDENTITY.familyName,
                alternateName: [...PERSON_IDENTITY.alternateNames],
                url: `${SITE_URL}/`,
                mainEntityOfPage: { '@id': profilePage },
                jobTitle: PERSON_IDENTITY.jobTitle,
                description: PERSON_IDENTITY.description,
                email: `mailto:${PERSON_IDENTITY.email}`,
                telephone: PERSON_IDENTITY.telephone,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: PERSON_IDENTITY.address.locality,
                    addressRegion: PERSON_IDENTITY.address.region,
                    addressCountry: PERSON_IDENTITY.address.country,
                },
                worksFor: {
                    '@type': 'Organization',
                    name: PERSON_IDENTITY.currentEmployer.name,
                },
                alumniOf: [
                    {
                        '@type': 'CollegeOrUniversity',
                        name: PERSON_IDENTITY.education.institution,
                    },
                    ...PERSON_IDENTITY.pastEmployers.map((emp) => ({
                        '@type': 'Organization',
                        name: emp.name,
                    })),
                ],
                hasCredential: [
                    {
                        '@type': 'EducationalOccupationalCredential',
                        name: PERSON_IDENTITY.education.degree,
                        credentialCategory: 'degree',
                        recognizedBy: {
                            '@type': 'CollegeOrUniversity',
                            name: PERSON_IDENTITY.education.institution,
                        },
                    },
                    ...PERSON_IDENTITY.certifications.map((cert) => ({
                        '@type': 'EducationalOccupationalCredential',
                        name: cert,
                        credentialCategory: 'certificate',
                    })),
                ],
                award: [...PERSON_IDENTITY.achievements],
                sameAs: [...PERSON_IDENTITY.sameAs],
                knowsAbout: [...PERSON_IDENTITY.knowsAbout],
            },
            {
                '@type': 'ItemList',
                '@id': projects,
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
                        author: { '@id': person },
                        ...(sys.codeRepository !== SOCIAL_PROFILES.github && { sameAs: sys.codeRepository }),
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
 * Generates sitemap.xml strictly from audited canonical, indexable production URLs.
 * Excludes external social URLs, # fragments, ? query routes, /api/* endpoints, and unlinked assets.
 */
export function buildSitemapXml(routeLastmods = {}, routes = INDEXABLE_ROUTES) {
    const entries = routes.map((route) => {
        const loc = `${SITE_URL}${route.path}`
        if (loc.includes('#') || loc.includes('?') || route.path.startsWith('/api/')) {
            throw new Error(`Invalid non-canonical route in sitemap: ${route.path}`)
        }
        const lastmod = routeLastmods[route.path] || route.defaultLastmod
        return `  <url>
    <loc>${loc}</loc>
    <lastmod>${escapeHtml(lastmod)}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    }).join('\n')

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`
}

/**
 * Generates a semantic <noscript> supplement placed outside #root in built HTML
 * so non-JS HTML fetchers see all case studies, semantic links, and /llms-full.txt references
 * with zero visual or React hydration impact.
 */
export function buildNoscriptHtml() {
    const chunksHtml = KNOWLEDGE_CHUNKS.map(
        (chunk) => `<section>
  <h2>${escapeHtml(chunk.title)}</h2>
  <pre>${escapeHtml(chunk.content)}</pre>
</section>`
    ).join('\n')

    const links = [
        { label: 'GitHub Profile', href: SOCIAL_PROFILES.github },
        { label: 'LinkedIn Profile', href: SOCIAL_PROFILES.linkedin },
        { label: 'Resume PDF', href: PERSON_IDENTITY.resumePath },
        { label: 'Scritur AI (Live)', href: SOCIAL_PROFILES.scritur },
        { label: 'Field Sales Tracking (Live)', href: SOCIAL_PROFILES.salesTracking },
        { label: 'RecruiterRisk (Live)', href: SOCIAL_PROFILES.recruiterRisk },
        { label: 'HOST Repository', href: `${SOCIAL_PROFILES.github}/host` },
        { label: 'Sales Tracking Repository', href: `${SOCIAL_PROFILES.github}/salesTracking` },
        { label: 'GM-UNet MRI Repository', href: `${SOCIAL_PROFILES.github}/soft-tissue-tumor-detection` },
        { label: 'VoiceOps Repository', href: `${SOCIAL_PROFILES.github}/hackblr` },
        { label: 'Lead Brain Repository', href: `${SOCIAL_PROFILES.github}/lead-brain` },
        { label: 'GlobalNews API Repository', href: `${SOCIAL_PROFILES.github}/globalnews-api` },
        { label: 'AgencyDesk Repository', href: `${SOCIAL_PROFILES.github}/agencydesk` },
        { label: 'PayStream Repository', href: `${SOCIAL_PROFILES.github}/PayStream` },
        { label: 'llms.txt', href: '/llms.txt' },
        { label: 'llms-full.txt', href: '/llms-full.txt' },
    ]
        .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
        .join('\n      ')

    return `<noscript>
  <article aria-label="Complete Portfolio Text Reference">
    <h1>${escapeHtml(PERSON_IDENTITY.name)} — ${escapeHtml(PERSON_IDENTITY.jobTitle)}</h1>
    <nav aria-label="Verified Profiles, Projects, and AI Documents">
      <ul>
      ${links}
      </ul>
    </nav>
    ${chunksHtml}
  </article>
</noscript>`
}
