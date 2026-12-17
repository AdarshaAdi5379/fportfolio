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
    sameAs: Object.freeze([
        SOCIAL_PROFILES.github,
        SOCIAL_PROFILES.linkedin,
        SOCIAL_PROFILES.scritur,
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

export const PAGE_METADATA = Object.freeze({
    home: Object.freeze({
        title: 'Adarsha K K — Full-Stack Software Engineer, AI & Systems Architect',
        description:
            'Adarsha K K is a Full-Stack Software Engineer in Bengaluru building commercial 22-module ERPs, multi-tenant AWS Docker infrastructure, and live RAG AI systems.',
        canonical: `${SITE_URL}/`,
        robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
        ogType: 'website',
        ogSiteName: 'Adarsha K K',
        ogLocale: 'en_IN',
        ogTitle: 'Adarsha K K — Full-Stack Software Engineer, AI & Systems Architect',
        ogDescription:
            'Full-stack engineer in Bengaluru shipping commercial 22-module ERPs, multi-tenant AWS/Docker platforms (70+ containers), and live RAG AI systems (scritur.space).',
        twitterCard: 'summary',
        twitterTitle: 'Adarsha K K — Full-Stack Software Engineer, AI & Systems Architect',
        twitterDescription:
            'Full-stack engineer in Bengaluru building 22-module ERPs, AWS/Docker infrastructure, and live RAG AI systems.',
    }),
})

/**
 * Audited canonical, indexable routes on the production domain.
 * Excludes external social URLs, # fragments, ? query parameters, /api/* endpoints, and legacy unlinked PDFs.
 */
export const INDEXABLE_ROUTES = Object.freeze([
    Object.freeze({
        path: '/',
        priority: '1.0',
        changefreq: 'weekly',
        defaultLastmod: '2026-12-17',
        sourcePaths: Object.freeze(['index.html', 'src', 'api/_knowledgeBase.js']),
    }),
    Object.freeze({
        path: '/Adarsha_.pdf',
        priority: '0.8',
        changefreq: 'monthly',
        defaultLastmod: '2026-11-30',
        sourcePaths: Object.freeze(['public/Adarsha_.pdf']),
    }),
])

export const ENTITY_IDS = Object.freeze({
    website: `${SITE_URL}/#website`,
    profilePage: `${SITE_URL}/#profilepage`,
    person: `${SITE_URL}/#person`,
    projects: `${SITE_URL}/#projects`,
})
