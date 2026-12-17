import { SERVICES } from '../data/services.js'
import { CASE_STUDIES } from '../data/portfolioData.js'

export const SITE_URL = 'https://adarshakk.vercel.app'
export const GOOGLE_SITE_VERIFICATION = 'qpqPuprJ1uZUF6QnBn5IwX9_TCmlvQf6dqw44k7LCrE'

export const SOCIAL_PROFILES = Object.freeze({
    github: 'https://github.com/AdarshaAdi5379',
    linkedin: 'https://linkedin.com/in/adarshakk',
    scritur: 'https://scritur.space',
    salesTracking: 'https://salestracking.edubricz.space/',
    recruiterRisk: 'https://recruiter-risk.vercel.app',
})

export const PERSON_IDENTITY = Object.freeze({
    name: 'Adarsha K K',
    givenName: 'Adarsha',
    familyName: 'K K',
    alternateNames: Object.freeze(['Adarsha', 'AdarshaAdi5379', 'adarshakk']),
    jobTitle: 'Full-Stack Software Engineer, AI Engineer & Systems Architect',
    description:
        'Full-stack software engineer in Bengaluru, India building commercial 22-module ERPs, multi-tenant AWS Docker infrastructure, and live RAG AI systems.',
    email: 'adarshakk1234@gmail.com',
    telephone: '+91-8050790981',
    displayPhone: '+91 8050790981',
    resumePath: '/Adarsha_.pdf',
    address: Object.freeze({
        locality: 'Bengaluru',
        region: 'Karnataka',
        country: 'IN',
    }),
    // Personal identity profiles only; Scritur is associated as a SoftwareApplication project.
    sameAs: Object.freeze([
        SOCIAL_PROFILES.github,
        SOCIAL_PROFILES.linkedin,
    ]),
    currentEmployer: Object.freeze({
        name: 'Royal Epic Interior & Furniture',
        role: 'Software Developer',
        startDate: '2026-08',
    }),
    pastEmployers: Object.freeze([
        Object.freeze({
            name: 'Edubricz Technologies',
            role: 'Full Stack Developer',
            startDate: '2026-01',
            endDate: '2026-07',
        }),
    ]),
    education: Object.freeze({
        institution: 'PES Institute of Technology & Management',
        degree: 'B.E. in Computer Science & Engineering',
        startDate: '2022',
        endDate: '2026',
    }),
    certifications: Object.freeze([
        'AWS Academy Cloud Foundations / AWS Cloud Solution Architect',
        'Introduction to Relational Databases (SQL) — IBM',
        'AI & Machine Learning Fundamentals — Infosys Springboard',
        'Software Engineering Essentials — Coursera',
    ]),
    achievements: Object.freeze([
        'Pine Labs AWS Hackathon 1st Place Winner (PayStream)',
        'IJSREM Vol. 9, Issue 11 (Nov 2025) — Deep Learning-Based Soft Tissue Tumor Detection using GM-UNet',
    ]),
    knowsAbout: Object.freeze([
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
        'MySQL',
        'Supabase',
        'Docker',
        'AWS',
        'Nginx',
        'Retrieval-Augmented Generation (RAG)',
        'ChromaDB',
        'Qdrant',
        'OpenAI API',
        'Google Gemini',
        'Cloud Infrastructure',
        'Enterprise Resource Planning (ERP)',
    ]),
})

export const ENTITY_IDS = Object.freeze({
    website: `${SITE_URL}/#website`,
    profilePage: `${SITE_URL}/#profilepage`,
    person: `${SITE_URL}/#person`,
    projects: `${SITE_URL}/#projects`,
})

const INDEX_ROBOTS = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
const NOINDEX_FOLLOW_ROBOTS = 'noindex, follow'
const NOINDEX_NOFOLLOW_ROBOTS = 'noindex, nofollow'

function buildMetaEntry({
    path,
    key,
    title,
    description,
    ogDescription = description,
    twitterDescription = description,
    indexable = true,
    robots = indexable ? INDEX_ROBOTS : NOINDEX_FOLLOW_ROBOTS,
    priority = '0.8',
    changefreq = 'monthly',
    defaultLastmod = '2026-12-17',
    sourcePaths = ['index.html', 'src', 'api/_knowledgeBase.js'],
    pageType = 'WebPage',
    breadcrumbLabel,
    service = null,
    projectId = null,
}) {
    const canonical = `${SITE_URL}${path}`
    return Object.freeze({
        key,
        path,
        title,
        description,
        canonical,
        robots,
        indexable,
        priority,
        changefreq,
        defaultLastmod,
        sourcePaths: Object.freeze([...sourcePaths]),
        pageType,
        breadcrumbLabel,
        service,
        projectId,
        ogType: 'website',
        ogSiteName: PERSON_IDENTITY.name,
        ogLocale: 'en_IN',
        ogTitle: title,
        ogDescription,
        twitterCard: 'summary',
        twitterTitle: title,
        twitterDescription,
    })
}

const CASE_STUDY_ROUTES = CASE_STUDIES.map((study) =>
    buildMetaEntry({
        key: `project:${study.id}`,
        path: `/projects/${study.id}`,
        title: `${study.shortName} Case Study — ${study.title} | Adarsha K K`,
        description: `${study.summary} Built by Adarsha K K using ${study.tech.slice(0, 5).join(', ')}.`,
        ogDescription: `${study.tagline} — ${study.scale}.`,
        twitterDescription: `${study.tagline} (${study.scale}).`,
        indexable: true,
        priority: '0.9',
        changefreq: 'monthly',
        defaultLastmod: '2026-12-17',
        sourcePaths: ['src/data/portfolioData.js', 'src/components/pages/ProjectCaseStudyPage.jsx', 'src/data/services.js'],
        pageType: 'WebPage',
        breadcrumbLabel: study.shortName,
        projectId: study.id,
    }),
)

export const ROUTE_REGISTRY = Object.freeze([
    buildMetaEntry({
        key: 'home',
        path: '/',
        title: 'Adarsha K K — Full-Stack Software Engineer, AI & Systems Architect',
        description:
            'Adarsha K K is a Full-Stack Software Engineer in Bengaluru building commercial 22-module ERPs, multi-tenant AWS Docker infrastructure, and live RAG AI systems.',
        ogDescription:
            'Full-stack engineer in Bengaluru shipping commercial 22-module ERPs, multi-tenant AWS/Docker platforms (70+ containers), and live RAG AI systems (scritur.space).',
        twitterDescription:
            'Full-stack engineer in Bengaluru building 22-module ERPs, AWS/Docker infrastructure, and live RAG AI systems.',
        indexable: true,
        priority: '1.0',
        changefreq: 'weekly',
        defaultLastmod: '2026-12-17',
        sourcePaths: ['index.html', 'src', 'api/_knowledgeBase.js'],
        pageType: 'ProfilePage',
        breadcrumbLabel: 'Home',
    }),
    buildMetaEntry({
        key: 'projects',
        path: '/projects',
        title: 'Shipped Production Systems & Case Studies | Adarsha K K',
        description:
            'Architectural case studies by Adarsha K K: Scritur AI RAG platform, Royal Epic 22-module ERP, HOST AWS/Docker PaaS, Field Sales Route CRM, and GM-UNet MRI segmentation.',
        indexable: true,
        priority: '0.9',
        changefreq: 'weekly',
        sourcePaths: ['src/data/portfolioData.js', 'src/components/pages/ProjectsIndexPage.jsx'],
        pageType: 'CollectionPage',
        breadcrumbLabel: 'Projects',
    }),
    ...CASE_STUDY_ROUTES,
    buildMetaEntry({
        key: 'services',
        path: '/services',
        title: 'Engineering Services for Product and Operations Teams | Adarsha K K',
        description: 'Explore web, AI, backend, cloud, mobile and automation services with engineering case studies and direct project inquiries.',
        pageType: 'CollectionPage',
        breadcrumbLabel: 'Services',
        sourcePaths: ['src/data/services.js', 'src/components/pages/ServicesPage.jsx', 'src/config/seo.js'],
    }),
    ...SERVICES.map(service => buildMetaEntry({
        key: `service:${service.slug}`,
        path: `/services/${service.slug}`,
        title: `${service.title} services | Adarsha K K`,
        description: service.summary,
        breadcrumbLabel: service.title,
        service,
        sourcePaths: ['src/data/services.js', 'src/data/portfolioData.js', 'src/components/pages/ServicesPage.jsx'],
    })),
    buildMetaEntry({
        key: 'experience',
        path: '/experience',
        title: 'Production Experience, Education & Credentials | Adarsha K K',
        description:
            'Full-stack engineering track record at Royal Epic Interior & Furniture and Edubricz Technologies, B.E. CSE at PESITM, Pine Labs AWS Hackathon 1st Place, and IJSREM publication.',
        indexable: true,
        priority: '0.8',
        changefreq: 'monthly',
        sourcePaths: ['src/data/portfolioData.js', 'src/components/pages/ExperiencePage.jsx'],
        pageType: 'ProfilePage',
        breadcrumbLabel: 'Experience',
    }),
    buildMetaEntry({
        key: 'skills',
        path: '/skills',
        title: 'Technical Stack & Engineering Capabilities | Adarsha K K',
        description:
            'Full-stack, applied RAG AI, cloud Docker/AWS infrastructure, and React Native mobile engineering stack of Adarsha K K mapped to production systems.',
        indexable: true,
        priority: '0.8',
        changefreq: 'monthly',
        sourcePaths: ['src/data/portfolioData.js', 'src/components/pages/SkillsPage.jsx'],
        pageType: 'WebPage',
        breadcrumbLabel: 'Skills',
    }),
    buildMetaEntry({
        key: 'open-source',
        path: '/open-source',
        title: 'Open-Source Codebases & AI Systems | Adarsha K K',
        description:
            '14 verified open-source repositories by Adarsha K K including VoiceOps, Lead Brain, AgencyDesk, PayStream, GlobalNews API, HOST, pdfToText, and bcs.',
        indexable: true,
        priority: '0.8',
        changefreq: 'weekly',
        sourcePaths: ['src/data/portfolioData.js', 'src/components/pages/OpenSourcePage.jsx'],
        pageType: 'CollectionPage',
        breadcrumbLabel: 'Open Source',
    }),
    buildMetaEntry({
        key: 'contact',
        path: '/contact',
        title: 'Hire Or Start A Technical Contract | Adarsha K K',
        description:
            'Contact Adarsha K K in Bengaluru for full-time Software Engineer, Full-Stack, AI Engineer, or Founding Engineer roles and scoped technical builds.',
        indexable: true,
        priority: '0.8',
        changefreq: 'monthly',
        sourcePaths: ['src/components/pages/ContactPage.jsx', 'src/components/Contact.jsx', 'src/config/seo.js'],
        pageType: 'ContactPage',
        breadcrumbLabel: 'Contact',
    }),
    buildMetaEntry({
        key: 'story',
        path: '/story',
        title: '3D Systems Archive (Interactive) | Adarsha K K',
        description:
            'Interactive Three.js particle archive summarizing Adarsha K K engineering milestones across distributed systems, AWS containers, ERPs, and RAG AI.',
        indexable: false,
        robots: NOINDEX_FOLLOW_ROBOTS,
        priority: '0.3',
        changefreq: 'monthly',
        sourcePaths: ['src/components/StoryMode.jsx', 'src/components/StoryCanvas.jsx'],
        pageType: 'WebPage',
        breadcrumbLabel: '3D Archive',
    }),
])

export const ROUTES_BY_PATH = Object.freeze(
    Object.fromEntries(ROUTE_REGISTRY.map((entry) => [entry.path, entry])),
)

export const PAGE_METADATA = Object.freeze(
    Object.fromEntries(ROUTE_REGISTRY.map((entry) => [entry.key, entry])),
)

export const NOT_FOUND_METADATA = Object.freeze({
    key: 'not-found',
    path: '/404.html',
    title: '404 — Route Not Found | Adarsha K K',
    description: 'The requested portfolio route does not exist.',
    canonical: null,
    robots: NOINDEX_NOFOLLOW_ROBOTS,
    indexable: false,
    ogType: 'website',
    ogSiteName: PERSON_IDENTITY.name,
    ogLocale: 'en_IN',
    ogTitle: '404 — Route Not Found | Adarsha K K',
    ogDescription: 'The requested portfolio route does not exist.',
    twitterCard: 'summary',
    twitterTitle: '404 — Route Not Found | Adarsha K K',
    twitterDescription: 'The requested portfolio route does not exist.',
})

export const INDEXABLE_ROUTES = Object.freeze(ROUTE_REGISTRY.filter(entry => entry.indexable))

export const DEFERRED_ROUTES = Object.freeze([
    Object.freeze({
        path: '/about',
        reason: 'Deferred to avoid thin/duplicate biography overlapping /, /experience, and /skills until standalone long-form narrative exists.',
    }),
    Object.freeze({
        path: '/resume',
        reason: 'Deferred because /Adarsha_.pdf is already the canonical resume document and an HTML wrapper would duplicate /experience and /skills.',
    }),
])
