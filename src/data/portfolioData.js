/**
 * Single verified source of truth for Adarsha K K's portfolio case studies,
 * work history, engineering capabilities, and open-source repositories.
 * Grounded strictly in existing components, resume PDFs, and api/_knowledgeBase.js.
 */

export const CASE_STUDIES = Object.freeze([
    {
        id: 'scritur',
        code: 'SC-01',
        shortName: 'Scritur AI',
        year: '2026',
        status: 'LIVE IN PRODUCTION',
        scale: '20+ Daily Users',
        badgeClass: 'bg-bottle text-ivory',
        category: 'DeveloperApplication',
        title: 'Scritur: AI Learning Platform & RAG Engine',
        tagline: 'Multi-Source Knowledge Ingestion & Citation-Backed AI Study Suite',
        summary:
            'An active production AI learning platform serving 20+ daily active users. Converts multi-modal materials — YouTube lectures, research PDFs, documentation, websites, and GitHub repositories — into an interactive AI tutor with cited streaming responses.',
        problem:
            'Learners studying across long YouTube lectures, dense PDFs, documentation sites, and GitHub repositories struggle with fragmented context and generic LLM answers that hallucinate without verifiable source citations.',
        solution:
            'Built a unified multi-source ingestion and Retrieval-Augmented Generation (RAG) study platform with ChromaDB metadata-filtered vector indexing, sub-650ms OpenAI streaming retrieval, strict timestamp/page citation anchors, and spaced repetition quizzes.',
        contribution:
            'Architected and shipped the end-to-end product — FastAPI streaming RAG orchestrator, multi-source ingestion workers (YouTube, PDF OCR, web, GitHub), React learning workspace, Google/GitHub OAuth, multi-tenant isolation, and Razorpay billing.',
        architectureFlow: [
            { step: 'Multi-Source Ingestion', detail: 'Extracts transcripts from YouTube videos, OCR from PDFs, websites & code repositories.' },
            { step: 'Semantic Vectorization', detail: 'Chunked embeddings indexed in ChromaDB vector database with metadata filtering.' },
            { step: 'Streaming AI Orchestrator', detail: 'FastAPI backend streaming tokens with direct source citations from OpenAI.' },
            { step: 'Personalized Learning Suite', detail: 'React client featuring automated flashcards, quizzes & spaced repetition tracking.' },
        ],
        metrics: [
            '20+ active users on live production web platform',
            'Sub-second (<650ms) RAG retrieval latency with ChromaDB vector search',
            'Multi-tenant workspace isolation & guest account migration',
            'Razorpay automated subscription billing & OAuth integration',
        ],
        challenges: [
            'Mitigated hallucination in complex technical domains by enforcing strict source chunk citation anchors with direct timestamp/page jumping.',
            'Scoped retrieval to each workspace using metadata filters in ChromaDB.',
            'Built automated spaced repetition algorithms dynamically scheduling review sessions based on user quiz accuracy scores.',
        ],
        tech: ['React', 'FastAPI', 'Python', 'ChromaDB', 'PostgreSQL', 'OpenAI', 'Docker', 'RAG'],
        links: {
            github: null,
            live: 'https://scritur.space',
        },
    },
    {
        id: 'royal-epic',
        code: 'RE-02',
        shortName: 'Royal Epic',
        year: '2026',
        status: 'COMMERCIAL PLATFORM',
        scale: '120+ Orders',
        badgeClass: 'bg-vermilion text-ivory',
        category: 'BusinessApplication',
        title: 'Royal Epic Commercial E-Commerce & 22-Module ERP',
        tagline: 'Unified Multi-Channel Storefront, Enterprise Operations ERP & Mobile Sales CRM',
        summary:
            'Architected and actively maintain the digital operations platform for Royal Epic Interior & Furniture. Integrates an end-to-end customer-facing e-commerce storefront with an automated 22-module administrative ERP and an Android Field Sales CRM app.',
        problem:
            'Retail and bespoke interior operations relied on disconnected manual workflows across product cataloging, quotations, tax-compliant invoicing, telecaller follow-ups, and unverified field sales site visits.',
        solution:
            'Engineered an integrated operations suite combining a React/TypeScript storefront with Three.js room visualization and Razorpay checkout, a 22-module internal ERP, a Telecaller CRM, Gemini AI consultation tools, and an Android Field Sales CRM.',
        contribution:
            'Software Developer owning full-stack system architecture, Supabase schema & RBAC design, Razorpay payment integration, automated PDF invoice generation, React Native + Expo Android CRM, and ongoing production maintenance.',
        architectureFlow: [
            { step: 'Storefront Experience', detail: 'Dynamic catalog, cart persistence, Razorpay checkout, and Three.js 3D room visualization.' },
            { step: '22-Module Admin ERP', detail: 'Centralized management of 80+ products, 120+ orders, quotations, and automated invoice PDFs.' },
            { step: 'Telecaller CRM', detail: 'Automated website lead capture, algorithmic lead assignment, and call activity logging.' },
            { step: 'Android Field Sales App', detail: 'React Native & Expo app with GPS-validated site visits and real-time employee tracking.' },
        ],
        metrics: [
            '120+ customer orders processed across retail & bespoke interior orders',
            '80+ products cataloged with real-time stock & quotation generation',
            'Reduced daily administrative operational overhead by ~40%',
            'Integrated Gemini AI voice assistant for automated interior design consultation',
        ],
        challenges: [
            'Engineered automated PDF invoice and quotation generator directly bound to live inventory and dynamic tax calculations.',
            'Implemented GPS location verification algorithms in the mobile app to verify field visits.',
            'Constructed role-based access control protecting customer financial records, supplier invoices, and employee logs.',
        ],
        tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'React Native', 'Expo', 'Razorpay', 'Three.js', 'Firebase'],
        links: {
            github: null,
            live: null,
        },
    },
    {
        id: 'host',
        code: 'HS-03',
        shortName: 'HOST PaaS',
        year: '2026',
        status: 'CLOUD INFRASTRUCTURE',
        scale: '70+ Containers',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        category: 'DeveloperApplication',
        title: 'HOST: Multi-Tenant Cloud Deployment Platform',
        tagline: 'Automated Container Orchestration & Tenant Lifecycle Control Plane',
        summary:
            'Engineered at Edubricz Technologies to provision, orchestrate, and supervise 50+ client web applications and WordPress installations running across a cluster of 70+ Docker containers on AWS EC2.',
        problem:
            'Provisioning, isolating, routing SSL domains for, and backing up dozens of client web applications manually on shared cloud compute caused slow setups, noisy-neighbor contention, and operational risk.',
        solution:
            'Built a multi-tenant PaaS control plane pairing Django REST Framework provisioning APIs, Docker CPU/RAM container isolation, dynamic Nginx SNI routing with automated SSL, encrypted AWS S3 snapshot backups, and a React/TypeScript operations console.',
        contribution:
            'Engineered core control-plane subsystems at Edubricz Technologies — Django REST APIs with RBAC, automated container provisioning & failover workflows, Nginx SNI ingress automation, encrypted S3 backup routines, and the React admin console.',
        architectureFlow: [
            { step: 'Nginx Ingress Routing', detail: 'Central reverse proxy handling dynamic SNI routing and automated SSL certificates.' },
            { step: 'Django Control Plane', detail: 'Secure REST APIs enforcing RBAC, tenant lifecycle management, and resource allocation.' },
            { step: 'Docker Orchestrator', detail: 'Automated multi-container provisioning with isolated CPU and RAM constraints.' },
            { step: 'Resilient Persistence', detail: 'Scheduled off-peak encrypted database and asset backups to AWS S3 buckets.' },
        ],
        metrics: [
            '50+ client web applications & CMS projects hosted and supervised',
            '70+ Docker containers orchestrated across AWS EC2 instances',
            'Reduced deployment provisioning time by ~58% and teardown by ~50%',
            'Scheduled encrypted S3 snapshot backups with zero reported data loss incidents',
        ],
        challenges: [
            'Designed multi-tenant container isolation using CPU and memory quotas on shared AWS EC2 compute.',
            'Engineered automated database and file snapshot routines executing off-peak encrypted backups to AWS S3.',
            'Built a unified React administration dashboard providing real-time container health diagnostics and restart controls.',
        ],
        tech: ['React', 'TypeScript', 'Django REST', 'Python', 'Docker', 'AWS EC2', 'AWS S3', 'Nginx', 'PostgreSQL', 'RBAC'],
        links: {
            github: 'https://github.com/AdarshaAdi5379/host',
            live: null,
        },
    },
    {
        id: 'sales-tracking',
        code: 'FS-04',
        shortName: 'Sales CRM',
        year: '2026',
        status: 'OPERATIONS PLATFORM',
        scale: '70+ Schools',
        badgeClass: 'bg-bottle text-ivory',
        category: 'BusinessApplication',
        title: 'Field Sales Route Optimization & Institution Analytics',
        tagline: 'Territory Route Planning & GPS-Verified Visit Logging Across 70+ Institutions',
        summary:
            'Developed and deployed an operational sales tracking platform at Edubricz Technologies utilized daily by 8 field sales representatives coordinating school partner networks across 70+ institutions.',
        problem:
            'Field sales representatives visiting schools across dispersed territories relied on manual paper logs, suffered from unoptimized travel routes, and lost visit notes on weak cellular networks.',
        solution:
            'Built a mobile-responsive field CRM and admin analytics portal featuring Google Maps API waypoint route planning, geofenced GPS check-ins with photo proof, offline draft caching, and automated territory and mileage reporting on AWS EC2 & RDS.',
        contribution:
            'Designed, built, and deployed the full production system at Edubricz Technologies — React + Vite rep/admin client, PHP & MySQL REST backend, Google Maps waypoint integration, offline draft resilience, and AWS EC2/RDS hosting.',
        architectureFlow: [
            { step: 'Route Planning Engine', detail: 'Google Maps API waypoint routing computing optimal daily travel paths.' },
            { step: 'Geofenced Check-In', detail: 'GPS-validated visit timestamps with photo proof and real-time location telemetry.' },
            { step: 'REST Backend', detail: 'PHP API persisting institution visit records and notes in MySQL.' },
            { step: 'Analytics Dashboard', detail: 'Management portal tracking sales funnel velocity, territory coverage, and mileage reimbursements.' },
        ],
        metrics: [
            'Used daily by 8 active sales reps across 70+ educational institutions',
            'Territory coverage reports and daily mileage accounting',
            'Deployed on AWS EC2 & RDS for reliable field availability',
            'Streamlined reporting cycles from manual paper logs into instant digital sync',
        ],
        challenges: [
            'Integrated Google Maps JavaScript API with responsive mobile layouts for reliable field operations on low-end cellular networks.',
            'Engineered offline-capable visit draft caching ensuring rep notes are preserved even when internet connection drops.',
        ],
        tech: ['React', 'Vite', 'PHP', 'MySQL', 'Google Maps API', 'AWS EC2', 'AWS RDS'],
        links: {
            github: 'https://github.com/AdarshaAdi5379/salesTracking',
            live: 'https://salestracking.edubricz.space/',
        },
    },
    {
        id: 'tumor-diagnosis',
        code: 'GM-05',
        shortName: 'GM-UNet MRI',
        year: '2025',
        status: 'DEEP LEARNING / MRI',
        scale: 'IJSREM Published',
        badgeClass: 'bg-vermilion text-ivory',
        category: 'MedicalScholarlyArticle',
        title: 'GM-UNet Soft Tissue Tumor MRI Segmentation',
        tagline: 'Clinical Computer Vision Pipeline for Precise Lesion Boundary Extraction',
        summary:
            'Deep learning medical computer vision pipeline applying GM-UNet and Visual Mamba architectures for automated segmentation and clinical classification of soft tissue tumors from MRI scans, published in IJSREM Vol. 9, Issue 11 (Nov 2025).',
        problem:
            'Soft tissue sarcomas in MRI scans exhibit irregular lesion boundaries, low tissue contrast, and severe background-to-tumor class imbalance that degrade standard U-Net segmentation accuracy.',
        solution:
            'Implemented a two-stage pipeline trained on 700+ Kaggle Soft-Tissue Sarcoma MRI images: (1) GM-UNet combining U-Net, GAN adversarial training, and Visual Mamba attention for boundary segmentation, and (2) EfficientNetB0 for benign vs. malignant ROI classification inside a Flask/Django web UI.',
        contribution:
            'Authored the IJSREM research paper and built the preprocessing pipeline (OpenCV contrast normalization), GM-UNet segmentation pipeline, EfficientNetB0 classifier (87% validation accuracy in 10 epochs), and web diagnostic overlay interface.',
        architectureFlow: [
            { step: 'Preprocessing Pipeline', detail: 'OpenCV normalizes the contrast of uploaded MRI images.' },
            { step: 'Feature Backbone', detail: 'Visual Mamba attention captures spatial context for segmentation.' },
            { step: 'Decoder & Masking', detail: 'GM-UNet uses adversarial training to segment lesion boundaries.' },
            { step: 'Inference Service', detail: 'EfficientNetB0 classifies the segmented region. The web interface displays masks and reports.' },
        ],
        metrics: [
            'Published in IJSREM Vol. 9, Issue 11 (Nov 2025)',
            'Trained & evaluated on 700+ Soft-Tissue Sarcoma MRI images',
            '87% EfficientNetB0 validation accuracy in 10 epochs for benign vs. malignant ROI classification',
            'Evaluated via Dice similarity coefficient and IoU boundary overlap scores',
        ],
        challenges: [
            'Evaluated lesion boundaries with Dice and IoU to measure overlap with reference masks.',
            'Normalized MRI contrast with OpenCV before segmentation and displayed predicted masks over the input scans.',
        ],
        tech: ['GM-UNet', 'TensorFlow', 'Keras', 'EfficientNetB0', 'Visual Mamba', 'OpenCV', 'Flask', 'MySQL'],
        links: {
            github: 'https://github.com/AdarshaAdi5379/soft-tissue-tumor-detection',
            live: null,
        },
    },
])

export const EXPERIENCE_ROLES = Object.freeze([
    {
        company: 'Royal Epic Interior & Furniture',
        role: 'Software Developer',
        period: 'Aug 2026 — Present',
        location: 'Bengaluru, India',
        type: 'Current Role',
        badgeClass: 'bg-bottle text-ivory',
        caseStudyPath: '/projects/royal-epic',
        highlights: [
            'Architected and actively maintain the customer-facing e-commerce storefront in React, TypeScript, Node.js, Express, Supabase, and Razorpay — processing 120+ customer orders with 80+ cataloged products.',
            'Engineered a comprehensive 22-module administrative ERP managing catalog inventory, orders, quotations, automated invoice generation, appointments, and reporting, reducing manual operational overhead by ~40%.',
            'Built an integrated Telecaller CRM featuring automated website enquiry capture, lead assignment algorithms, call logging, follow-up scheduling, and granular role-based access control (RBAC).',
            'Developed and deployed an internal Android Field Sales CRM in React Native, Expo, and Supabase featuring GPS-verified on-site visits, photo proof capture, real-time employee location tracking, and Firebase push notifications.',
        ],
        tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'React Native', 'Razorpay', 'Firebase'],
    },
    {
        company: 'Edubricz Technologies',
        role: 'Full Stack Developer',
        period: 'Jan 2026 — Jul 2026',
        location: 'Bengaluru, India',
        type: 'Full-Time Experience',
        badgeClass: 'bg-vermilion text-ivory',
        caseStudyPath: '/projects/host',
        highlights: [
            'Engineered key subsystems for HOST, a deployment management platform used to host, orchestrate, and supervise 50+ projects across 70+ Docker containers and AWS EC2 instances.',
            'Built React control dashboards and Django REST APIs implementing authentication, multi-tenant isolation, container resource quotas, and automated deployment workflows.',
            'Automated tenant provisioning pipelines and managed AWS infrastructure including automated backup snapshots to encrypted S3 buckets, health monitoring, and container failover routines.',
            'Built and deployed a field sales tracking platform used daily by 8 sales representatives coordinating school partner networks across 70+ educational institutions.',
        ],
        tech: ['React', 'Python', 'Django REST', 'Docker', 'AWS EC2', 'AWS S3', 'Nginx', 'MySQL'],
    },
    {
        company: 'PES Institute of Technology & Management',
        role: 'B.E. in Computer Science & Engineering',
        period: '2022 — 2026',
        location: 'Shivamogga / Bengaluru, India',
        type: 'Education',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        caseStudyPath: '/projects/tumor-diagnosis',
        highlights: [
            'Graduated with 8.0 / 10 CGPA, establishing core competencies in Data Structures, Algorithms, Distributed Computing, Database Management Systems, and Computer Networks.',
            'Pine Labs AWS Hackathon Winner (1st Place): Engineered PayStream, an automated event-driven payment trigger pipeline.',
            'Authored and published research in IJSREM (Vol. 9, Issue 11, Nov 2025) on deep learning medical segmentation using GM-UNet and Visual Mamba architectures.',
        ],
        tech: ['Algorithms', 'Data Structures', 'Distributed Systems', 'Computer Networks', 'Machine Learning'],
    },
])

export const CAPABILITY_PILLARS = Object.freeze([
    {
        code: 'CAP-01',
        chipClass: 'bg-bottle text-ivory',
        title: 'Full Stack & API Architecture',
        description:
            'Production-ready web applications with robust REST API layers, schema-first relational databases, and multi-tenant isolation.',
        skills: [
            'React, TypeScript & Vite',
            'FastAPI, Django REST & Express',
            'PostgreSQL, MySQL & Supabase',
            'RBAC & Razorpay Subscriptions',
        ],
        proofPath: '/projects/royal-epic',
        proofLabel: 'Royal Epic 22-Module ERP',
    },
    {
        code: 'CAP-02',
        chipClass: 'bg-vermilion text-ivory',
        title: 'Applied AI & RAG Engineering',
        description:
            'Reliable AI integrated directly into user workflows — sub-second semantic search, citation provenance, and streaming token pipelines.',
        skills: [
            'RAG Pipelines & ChromaDB Vectors',
            'OpenAI & Gemini API Integration',
            'Streaming Chat & Citation Injection',
            'Spaced Repetition & Quiz Engines',
        ],
        proofPath: '/projects/scritur',
        proofLabel: 'Scritur RAG Platform',
    },
    {
        code: 'CAP-03',
        chipClass: 'bg-carbon-slate text-bed-lit',
        title: 'Cloud & Container Infrastructure',
        description:
            'Containerized deployments, automated tenant provisioning, and reproducible continuous integration pipelines.',
        skills: [
            'Docker Multi-Container Orchestration',
            'AWS EC2 & S3 Encrypted Snapshots',
            'Nginx Reverse Proxy & SSL Automation',
            'GitHub Actions CI/CD & Linux Admin',
        ],
        proofPath: '/projects/host',
        proofLabel: 'HOST Cloud Control Plane',
    },
    {
        code: 'CAP-04',
        chipClass: 'bg-ivory text-carbon',
        title: 'Mobile & Field Operations',
        description:
            'Cross-platform field applications designed for real-world reliability, offline state caching, and location validation.',
        skills: [
            'React Native & Expo Ecosystem',
            'GPS Validation & Geofencing',
            'Firebase Cloud Messaging (FCM)',
            'Offline Data Caching & Sync',
        ],
        proofPath: '/projects/sales-tracking',
        proofLabel: 'Field Sales Route CRM',
    },
])

export const SKILL_INVENTORY = Object.freeze([
    {
        category: 'Languages',
        items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C', 'PHP'],
    },
    {
        category: 'Frontend & Mobile',
        items: ['React (18/19)', 'Next.js (15/16)', 'React Native & Expo', 'Tailwind CSS', 'Vite', 'Three.js', 'TanStack Query', 'Zustand', 'Zod'],
    },
    {
        category: 'Backend & APIs',
        items: ['FastAPI', 'Django & DRF', 'Node.js & Express', 'Spring Boot 3 (Java 21)', 'Flask', 'REST APIs', 'JWT & RBAC', 'SSE / WebSockets'],
    },
    {
        category: 'Databases & Vector Stores',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'SQLite', 'ChromaDB', 'Qdrant Cloud'],
    },
    {
        category: 'AI / ML & Agents',
        items: ['RAG Pipelines', 'LLM Tool Agents', 'OpenAI API', 'Google Gemini', 'Vapi (STT/TTS)', 'LangChain', 'TensorFlow / Keras', 'PyTorch', 'OpenCV', 'Tesseract OCR'],
    },
    {
        category: 'Cloud, Edge & DevOps',
        items: ['AWS (EC2, S3, RDS)', 'Docker', 'Nginx (SNI/SSL)', 'Cloudflare Workers', 'GitHub Actions CI/CD', 'Linux Admin', 'Terraform', 'Razorpay & FCM'],
    },
])

export const FEATURED_OPEN_SOURCE = Object.freeze([
    {
        code: 'AD',
        name: 'AgencyDesk',
        tag: 'MULTI-TENANT',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        description: 'Multi-tenant agency-client project portal built with async FastAPI, SQLAlchemy 2.0, PostgreSQL 16, and React 19 enforcing strict tenant isolation (404 cross-tenant) and RBAC with 75 pytest tests.',
        stack: 'FastAPI · SQLAlchemy · PostgreSQL · React 19',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/agencydesk',
        category: 'Backend & Enterprise',
    },
    {
        code: 'PS',
        name: 'PayStream',
        tag: '1ST PLACE AWS',
        badgeClass: 'bg-bottle text-ivory',
        description: '1st Place Winner at Pine Labs AWS Hackathon — rule-driven, event-driven payment trigger engine with automated settlement and AI rule explanation.',
        stack: 'FastAPI · AWS · Python · React',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/PayStream',
        category: 'Hackathon & Systems',
    },
    {
        code: 'PT',
        name: 'pdfToText',
        tag: 'OFFLINE OCR',
        badgeClass: 'bg-vermilion text-ivory',
        description: 'Fully offline multi-threaded OCR pipeline exporting scanned textbooks to .txt, .md, .html, .json, and .docx with bounding box and layout preservation.',
        stack: 'Python · Tesseract · OpenCV · Poppler',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/pdfToText',
        category: 'Systems & Tooling',
    },
    {
        code: 'BC',
        name: 'bcs',
        tag: 'OPTIMIZATION',
        badgeClass: 'bg-ivory text-carbon',
        description: 'Discrete-event simulation plus greedy & beam search (K=3) EV bus fleet charging optimizer modeling queue delays, route constraints, and grid thresholds.',
        stack: 'Python · Streamlit · Beam Search',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/bcs',
        category: 'Systems & Tooling',
    },
])

export const ALL_OPEN_SOURCE_REPOS = Object.freeze([
    ...FEATURED_OPEN_SOURCE,
    {
        code: 'VO',
        name: 'VoiceOps (hackblr)',
        tag: 'VOICE AGENT',
        badgeClass: 'bg-bottle text-ivory',
        description: 'Voice-first internal HR & workflow agent using Vapi (STT/TTS), FastAPI, Qdrant Cloud (BAAI/bge-small-en-v1.5), Gemini 1.5 Flash, and React with multi-turn context memory and action execution.',
        stack: 'Vapi · FastAPI · Qdrant · Gemini 1.5 Flash · React',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/hackblr',
        category: 'AI Agents & Applied AI',
    },
    {
        code: 'LB',
        name: 'Second Brain Lead Finder (lead-brain)',
        tag: 'AI PIPELINE',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        description: 'Multi-stage Playwright crawler with content-hash disk cache, contact/SEO/visual audits, LLM extraction & scoring into SQLite, semantic search, and Streamlit AI chat.',
        stack: 'Python · Playwright · SQLite · Streamlit · LLM',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/lead-brain',
        category: 'AI Agents & Applied AI',
    },
    {
        code: 'CA',
        name: 'AI Spend Audit (credAI)',
        tag: 'FINOPS AI',
        badgeClass: 'bg-vermilion text-ivory',
        description: 'Instant AI tool spend analyzer (Cursor, Copilot, Claude, ChatGPT, Gemini) built for Credex with deterministic savings rules, AI summaries, and shareable reports.',
        stack: 'TypeScript · React · Deterministic Rules · LLM',
        language: 'TypeScript',
        url: 'https://github.com/AdarshaAdi5379/credAI',
        category: 'AI Agents & Applied AI',
    },
    {
        code: 'RR',
        name: 'RecruiterRisk (conf-apply)',
        tag: 'TRUST & FRAUD',
        badgeClass: 'bg-bottle text-ivory',
        description: 'AI-driven recruiter trust and fraud-detection platform using React, Express, Supabase Postgres, JWT RBAC, Clearbit, Hunter.io, and Google Safe Browsing.',
        stack: 'React · Express · Supabase · JWT RBAC',
        language: 'JavaScript',
        url: 'https://github.com/AdarshaAdi5379/conf-apply',
        liveUrl: 'https://recruiter-risk.vercel.app',
        category: 'AI Agents & Applied AI',
    },
    {
        code: 'GN',
        name: 'GlobalNews API',
        tag: 'EDGE PROXY',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        description: 'Cached Cloudflare Worker proxy for the GDELT DOC 2.0 API powering the GlobalNews Android app — cutting 13–27s upstream latency to ~2ms on edge cache HIT with strict query whitelisting.',
        stack: 'Cloudflare Workers · Edge Cache · GDELT 2.0',
        language: 'JavaScript',
        url: 'https://github.com/AdarshaAdi5379/globalnews-api',
        category: 'Edge & Infrastructure',
    },
    {
        code: 'HS',
        name: 'HOST Control Plane',
        tag: 'PAAS / DOCKER',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        description: 'Multi-tenant cloud deployment platform orchestrating 50+ projects across 70+ Docker containers on AWS EC2 with Django REST, Nginx SNI routing, and encrypted S3 backups.',
        stack: 'Django REST · React · Docker · AWS EC2/S3 · Nginx',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/host',
        category: 'Edge & Infrastructure',
    },
    {
        code: 'HC',
        name: 'Healthcare Backend',
        tag: 'OPENAPI / DRF',
        badgeClass: 'bg-bottle text-ivory',
        description: 'Django 6.0 + DRF + PostgreSQL + SimpleJWT + drf-spectacular (OpenAPI/Swagger) patient-doctor management API covered by 41 Django tests.',
        stack: 'Django 6 · DRF · PostgreSQL · SimpleJWT · Swagger',
        language: 'Python',
        url: 'https://github.com/AdarshaAdi5379/healthcare',
        category: 'Backend & Enterprise',
    },
    {
        code: 'RC',
        name: 'Enterprise Receipt Management (reciept)',
        tag: 'AUDIT / PDF',
        badgeClass: 'bg-vermilion text-ivory',
        description: 'Next.js 15 + TypeScript + Django 4.2 DRF + PostgreSQL + WeasyPrint platform for Excel ingestion, immutable version history, field-level audit logging, and signed share links.',
        stack: 'Next.js 15 · Django DRF · PostgreSQL · WeasyPrint',
        language: 'TypeScript',
        url: 'https://github.com/AdarshaAdi5379/reciept',
        category: 'Backend & Enterprise',
    },
    {
        code: 'MC',
        name: 'Music Catalog Insights (music-cataloger)',
        tag: 'SPRING BOOT',
        badgeClass: 'bg-ivory text-carbon',
        description: 'Full-stack Next.js 16 (Turbopack) + Spring Boot 3.4.2 (Java 21) + PostgreSQL + Spring Security 6 JWT + Caffeine caching integrating the Apple iTunes API.',
        stack: 'Next.js 16 · Spring Boot 3.4 · Java 21 · PostgreSQL',
        language: 'Java',
        url: 'https://github.com/AdarshaAdi5379/music-cataloger',
        category: 'Backend & Enterprise',
    },
    {
        code: 'TC',
        name: 'Terminal Calci',
        tag: 'CI/CD DOCKER',
        badgeClass: 'bg-carbon-slate text-bed-lit',
        description: 'Java 25 CLI calculator featuring multi-stage Docker builds (JDK to JRE) and automated GitHub Actions CI/CD publishing to Docker Hub.',
        stack: 'Java 25 · Docker Multi-Stage · GitHub Actions',
        language: 'Java',
        url: 'https://github.com/AdarshaAdi5379/terminal-calci',
        category: 'Edge & Infrastructure',
    },
])
