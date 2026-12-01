/**
 * Verified knowledge chunks for Adarsha K K's portfolio RAG assistant.
 * Sources: portfolio components, resume PDFs (public/Adarsha_.pdf, Adarsha_KK_Dev.pdf,
 * docs/IBM_Resume.pdf, docs/resume (4).pdf), and GitHub repositories (github.com/AdarshaAdi5379).
 */

export const CORE_IDENTITY_BRIEF = `Core Identity & Current Status (always in scope):
- Name: Adarsha K K — Full-Stack Software Engineer, AI Engineer & Systems Architect.
- Location: Bengaluru, Karnataka, India.
- Current Role (Aug 2026 – Present): Software Developer at Royal Epic Interior & Furniture (Bengaluru), owning their React/TypeScript/Node/Express/Supabase/Razorpay e-commerce storefront (120+ total customer orders processed, 80+ cataloged products), 22-module ERP (~40% less manual work), Telecaller CRM, Android Field Sales CRM, and Gemini AI voice/chat consultation.
- Previous Experience (Jan 2026 – Jul 2026): Full Stack Developer at Edubricz Technologies (Bengaluru), engineering HOST (50+ projects, 70+ Docker containers on AWS EC2) and a Field Sales Route Optimization platform (8 reps, 70+ schools).
- Live AI Product: Scritur (https://scritur.space) — AI learning & RAG study platform serving 20+ daily active users.
- Education & Experience Scope: B.E. in Computer Science & Engineering, PES Institute of Technology & Management (2022–2026), 8.0 / 10 CGPA; ~1 year of professional industry experience in 2026 plus Pine Labs AWS Hackathon 1st Place Winner (PayStream).
- Availability: Open to full-time Software Engineer, Full-Stack, AI Engineer, and Founding Engineer roles (Bengaluru, India tech hubs, or global remote) as well as scoped technical contracts — immediate / short-notice availability.
- Contact: adarshakk1234@gmail.com | +91 8050790981 (phone & WhatsApp) | GitHub: https://github.com/AdarshaAdi5379 (29 public repos) | LinkedIn: https://linkedin.com/in/adarshakk | Live AI product: https://scritur.space | Resume: /Adarsha_.pdf`

export const KNOWLEDGE_CHUNKS = Object.freeze([
    {
        id: 'current-status-availability',
        title: 'Current Role, Status, Hiring & Contact',
        category: 'status',
        tags: ['current', 'status', 'now', 'working', 'job', 'available', 'hire', 'contract', 'freelance', 'contact', 'resume', 'bengaluru', 'remote', 'notice'],
        aliases: ['what is he doing now', 'current company', 'open to work', 'relocate', 'whatsapp', 'email', 'phone', 'salary', 'availability'],
        content: `Current Status & Availability:
- Currently working as a Software Developer at Royal Epic Interior & Furniture in Bengaluru (Aug 2026 – Present), where he maintains the production e-commerce platform, 22-module internal ERP, Telecaller CRM, and Android Field Sales CRM.
- Also actively maintains Scritur (https://scritur.space), a live AI learning RAG platform serving 20+ daily active users, and builds open-source tools on GitHub (29 public repositories at https://github.com/AdarshaAdi5379).
- Hiring status: Actively open to full-time Software Engineer, Full-Stack Engineer, AI Engineer, and Founding Engineer positions (India or global remote) as well as scoped freelance/contract builds, with immediate or short-notice availability.
- Direct contact: Email adarshakk1234@gmail.com, Phone/WhatsApp +91 8050790981, LinkedIn https://linkedin.com/in/adarshakk, Resume PDF at /Adarsha_.pdf.`,
    },
    {
        id: 'proj-scritur',
        title: 'Scritur — Live AI Learning Platform & RAG Engine',
        category: 'project',
        projectRef: '#project=scritur',
        tags: ['scritur', 'rag', 'ai', 'chromadb', 'fastapi', 'openai', 'streaming', 'youtube', 'pdf', 'ocr', 'flashcards', 'spaced repetition', 'mentor', 'razorpay', 'oauth', 'postgres'],
        aliases: ['scritur.space', 'ai tutor', 'ai mentor', 'vector search', 'learning platform', 'knowledge ingestion'],
        content: `Scritur (#project=scritur, live at https://scritur.space, 2026):
- Production AI learning platform serving 20+ active daily users.
- Multi-source ingestion pipeline: extracts transcripts from YouTube lectures, OCR text from PDFs and documents, websites, and GitHub repositories into chunked embeddings in ChromaDB with metadata filtering.
- FastAPI + OpenAI streaming RAG orchestrator delivering sub-second (<650ms) retrieval with strict source-chunk citation anchors (timestamp/page jumping to mitigate hallucinations).
- Learning suite in React: AI Mentor, automated flashcards, quizzes, personalized learning paths, and spaced repetition scheduling based on quiz accuracy.
- Production SaaS features: multi-tenant workspace isolation, guest account migration, Google & GitHub OAuth, usage limits, and Razorpay subscription billing.
- Stack: React, FastAPI, Python, ChromaDB, PostgreSQL, OpenAI, Docker.`,
    },
    {
        id: 'proj-royal-epic',
        title: 'Royal Epic Interior & Furniture — E-Commerce, 22-Module ERP & Field CRM',
        category: 'experience',
        projectRef: '#project=royal-epic',
        tags: ['royal epic', 'erp', 'ecommerce', 'e-commerce', 'razorpay', 'supabase', 'node', 'express', 'react', 'typescript', 'three.js', 'react native', 'expo', 'android', 'gemini', 'voice', 'crm', 'firebase'],
        aliases: ['22 module erp', 'telecaller crm', 'field sales app', 'interior consultation', 'invoice pdf'],
        content: `Royal Epic Interior & Furniture (#project=royal-epic, Aug 2026 – Present, Bengaluru):
- Role: Software Developer owning end-to-end architecture, payments, CI/CD, and feature delivery.
- E-Commerce Storefront: React, TypeScript, Node.js, Express, Supabase, and Razorpay supporting 80+ cataloged products, cart, checkout, Three.js 3D room visualization, and 120+ processed customer orders.
- Gemini AI Integration: Integrated Gemini-based AI consultation features including chat, voice interaction, and AI-generated interior design ideas.
- 22-Module Admin ERP: Inventory, orders, quotations, automated PDF invoice generation bound to live stock/taxes, appointments, content, and reporting — cutting manual operational overhead by ~40%.
- Telecaller CRM: Automated website enquiry capture, algorithmic lead assignment, call logging, follow-up scheduling, and RBAC.
- Android Field Sales CRM: React Native + Expo + TypeScript + Supabase + Firebase Cloud Messaging (FCM) with GPS-verified site visits, photo proof capture, and real-time employee tracking.`,
    },
    {
        id: 'proj-host',
        title: 'HOST — Multi-Tenant Cloud Deployment Platform & Edubricz',
        category: 'experience',
        projectRef: '#project=host',
        tags: ['host', 'edubricz', 'docker', 'aws', 'ec2', 's3', 'rds', 'nginx', 'django', 'drf', 'rbac', 'multi-tenant', 'wordpress', 'cloud', 'devops', 'paas', 'containers'],
        aliases: ['deployment platform', 'container orchestration', 'sni routing', 'ssl', 'backups', 'failover', 'hpanel'],
        content: `HOST Cloud Deployment Platform (#project=host, https://github.com/AdarshaAdi5379/host, Edubricz Technologies Jan 2026 – Jul 2026):
- Multi-tenant cloud control plane engineered at Edubricz Technologies to host and supervise 50+ client web applications (mostly WordPress and full-stack apps) across 70+ Docker containers on AWS EC2.
- Backend & Control Plane: Django REST Framework APIs enforcing RBAC, tenant isolation, CPU/RAM container quotas, automated tenant provisioning, and failover workflows (gateway & compute workers, MinIO/S3, PostgreSQL).
- Frontend Dashboard: React + TypeScript + Vite + Tailwind + Zustand + TanStack Query + Zod admin console for container health diagnostics, deployments, and domain management.
- Networking & Resilience: Nginx reverse proxy with dynamic SNI routing and automated SSL, plus scheduled off-peak encrypted database/asset backups to AWS S3 with zero data-loss incidents (reducing deployment time by ~58% and teardown by ~50% per GitHub profile README).`,
    },
    {
        id: 'proj-sales-tracking',
        title: 'Field Sales Route Optimization & Institution Analytics',
        category: 'project',
        projectRef: '#project=sales-tracking',
        tags: ['sales tracking', 'salestracking', 'edubricz', 'google maps', 'php', 'mysql', 'react', 'aws', 'ec2', 'rds', 'gps', 'routes', 'schools', 'offline'],
        aliases: ['field sales crm', 'route optimization', 'school visits', 'mileage', 'geofenced'],
        content: `Field Sales Route Optimization (#project=sales-tracking, live at https://salestracking.edubricz.space/, repo https://github.com/AdarshaAdi5379/salesTracking):
- Built at Edubricz Technologies and used daily by 8 field sales reps managing school partner networks across 70+ educational institutions.
- Features Google Maps API waypoint route planning, geofenced GPS-timestamped check-ins with photo proof, offline-capable visit draft caching for weak cellular networks, and management analytics for territory coverage and mileage reimbursements.
- Stack: React + Vite (Admin & Mobile-responsive rep app), PHP, MySQL, Google Maps API, deployed on AWS EC2 & RDS.`,
    },
    {
        id: 'gh-ai-agents-voiceops-leadbrain',
        title: 'AI Agent Systems: VoiceOps (hackblr), Lead Brain, AI Spend Audit (credAI) & RecruiterRisk',
        category: 'github',
        tags: ['agent', 'agents', 'voiceops', 'hackblr', 'lead-brain', 'lead brain', 'credai', 'recruiter', 'recruiterrisk', 'conf-apply', 'vapi', 'qdrant', 'gemini', 'playwright', 'streamlit', 'fraud'],
        aliases: ['ai agent', 'ai agents', 'voice assistant', 'workflow assistant', 'lead finder', 'spend audit', 'trust verification'],
        content: `AI Agent & Applied AI Systems on GitHub:
1. VoiceOps (https://github.com/AdarshaAdi5379/hackblr): Voice-first internal HR and task workflow agent built with Vapi (STT + TTS), FastAPI, Qdrant Cloud (BAAI/bge-small-en-v1.5 embeddings), Gemini 1.5 Flash, and React. Performs intent classification (knowledge query vs. workflow action vs. follow-up), retrieves cited policy answers from Qdrant, maintains multi-turn context memory ("assign it to Rahul"), and executes actions like creating tasks and leave requests.
2. Second Brain Lead Finder / lead-brain (https://github.com/AdarshaAdi5379/lead-brain): Multi-stage AI pipeline that crawls websites via Playwright (with content-hash disk cache), runs contact/SEO/visual audits, performs LLM extraction and opportunity scoring into SQLite, builds a semantic search index, and exposes a Streamlit dashboard with grounded AI chat.
3. AI Spend Audit / credAI (https://github.com/AdarshaAdi5379/credAI): Instant AI tool spend analyzer (Cursor, Copilot, Claude, ChatGPT, Gemini) built for Credex with deterministic savings rules, AI summaries, and shareable public reports.
4. RecruiterRisk / conf-apply (live at https://recruiter-risk.vercel.app, repo https://github.com/AdarshaAdi5379/conf-apply): AI-driven recruiter trust and fraud-detection platform using React, Express, Supabase Postgres, JWT RBAC, Clearbit, Hunter.io, and Google Safe Browsing.`,
    },
    {
        id: 'gh-backend-enterprise',
        title: 'Backend & Enterprise Platforms: AgencyDesk, Healthcare API, ERMS Receipt, Music Cataloger',
        category: 'github',
        tags: ['agencydesk', 'healthcare', 'reciept', 'receipt', 'erms', 'music-cataloger', 'fastapi', 'django', 'spring boot', 'java', 'postgresql', 'sqlalchemy', 'asyncpg', 'jwt', 'swagger', 'nextjs', 'tests'],
        aliases: ['backend', 'api', 'multi-tenant', 'spring', 'weasyprint', 'audit log', 'pytest'],
        content: `Backend & Multi-Service Systems on GitHub:
1. AgencyDesk (https://github.com/AdarshaAdi5379/agencydesk): Multi-tenant agency-client project portal built with async FastAPI, SQLAlchemy 2.0, asyncpg, PostgreSQL 16, React 19, Tailwind v4, and TanStack Query. Enforces strict tenant isolation (404 cross-tenant) and RBAC (AGENCY_ADMIN, AGENCY_MEMBER, CLIENT_USER) with 75 pytest tests.
2. Healthcare Backend (https://github.com/AdarshaAdi5379/healthcare): Django 6.0 + DRF + PostgreSQL + SimpleJWT + drf-spectacular (OpenAPI/Swagger) patient-doctor management API with 41 Django tests.
3. Enterprise Receipt Management System / reciept (https://github.com/AdarshaAdi5379/reciept): Next.js 15 + TypeScript + Django 4.2 DRF + PostgreSQL + WeasyPrint platform for Excel ingestion, immutable version history, field-level audit logging, PDF generation, and signed share links.
4. Music Catalog Insights Platform (https://github.com/AdarshaAdi5379/music-cataloger): Full-stack Next.js 16 (Turbopack) + Spring Boot 3.4.2 (Java 21) + PostgreSQL + Spring Security 6 JWT + Caffeine caching integrating the Apple iTunes API.`,
    },
    {
        id: 'gh-edge-infra-hackathon',
        title: 'Edge Proxy, Hackathon & Optimization Systems: GlobalNews API, PayStream, BCS, pdfToText, Terminal Calci',
        category: 'github',
        tags: ['globalnews', 'globalnews-api', 'cloudflare', 'worker', 'gdelt', 'paystream', 'pine labs', 'hackathon', 'bcs', 'bus', 'ev', 'pdftotext', 'ocr', 'tesseract', 'terminal-calci', 'docker', 'github actions', 'fos', 'taskzen', 'taskcode'],
        aliases: ['edge caching', 'cloudflare worker', 'android proxy', 'payment trigger', 'charging scheduler', 'beam search', 'ci/cd'],
        content: `Edge, Hackathon & Systems Engineering Repositories:
1. GlobalNews API (https://github.com/AdarshaAdi5379/globalnews-api): Cached Cloudflare Worker proxy for the GDELT DOC 2.0 API powering the GlobalNews Android app — drops 13–27s upstream GDELT latency down to ~2ms on edge cache HIT with strict query whitelisting and 600s TTL.
2. PayStream (https://github.com/AdarshaAdi5379/PayStream): 1st Place Winner at Pine Labs AWS Hackathon — rule-driven, event-driven payment trigger engine (FastAPI, AWS, Python, React) with automated settlement and AI rule explanation.
3. Bus Charging Scheduler / bcs (https://github.com/AdarshaAdi5379/bcs): Discrete-event simulation + greedy & beam search (K=3) EV bus fleet charging optimizer built with Python, Streamlit, and YAML scenarios with plan explainability.
4. pdfToText (https://github.com/AdarshaAdi5379/pdfToText): Fully offline multi-threaded OCR pipeline (Python, Tesseract, OpenCV, Poppler, desktop GUI) exporting scanned textbooks to .txt, .md, .html, .json, and .docx.
5. Terminal Calci (https://github.com/AdarshaAdi5379/terminal-calci): Java 25 CLI calculator with multi-stage Docker build (JDK -> JRE) and automated GitHub Actions CI/CD publishing to Docker Hub (adarsha5389/terminal-calci).
6. Other repos: TaskCode/TaskZen PWA (TypeScript/Supabase task manager), fos / Unbound (cryptographically pseudonymous platform), MAX-3D (Next.js e-commerce).`,
    },
    {
        id: 'proj-tumor-research',
        title: 'GM-UNet Soft Tissue Tumor MRI Segmentation & IJSREM Publication',
        category: 'research',
        projectRef: '#project=tumor-diagnosis',
        tags: ['tumor', 'gm-unet', 'mri', 'unet', 'visual mamba', 'efficientnet', 'tensorflow', 'keras', 'opencv', 'flask', 'deep learning', 'computer vision', 'research', 'publication', 'ijsrem'],
        aliases: ['medical imaging', 'segmentation', 'paper', 'published', 'sarcoma'],
        content: `GM-UNet Soft Tissue Tumor MRI Segmentation (#project=tumor-diagnosis, https://github.com/AdarshaAdi5379/soft-tissue-tumor-detection):
- Published research in the International Journal of Scientific Research in Engineering and Management (IJSREM), Vol. 9, Issue 11, Nov 2025.
- Two-stage medical computer vision pipeline trained on 700+ Kaggle Soft-Tissue Sarcoma MRI images: (1) GM-UNet combining U-Net, GAN adversarial training, and Visual Mamba attention for lesion boundary segmentation (Dice & IoU metrics), and (2) EfficientNetB0 for benign vs. malignant ROI classification (achieving 87% validation accuracy in 10 epochs).
- Deployed with a Flask/Django web interface and MySQL authentication for real-time MRI upload, contrast-normalized OpenCV preprocessing, mask overlay visualization, and mini-reports.`,
    },
    {
        id: 'education-certifications',
        title: 'Education, Hackathon Awards & Certifications',
        category: 'credentials',
        tags: ['education', 'college', 'pesitm', 'degree', 'cgpa', 'certifications', 'aws', 'ibm', 'coursera', 'infosys', 'hackathon', 'pine labs'],
        aliases: ['b.e.', 'computer science', 'shivamogga', 'solutions architect', 'relational databases'],
        content: `Education & Credentials:
- Degree: B.E. in Computer Science & Engineering, PES Institute of Technology & Management (PESITM), Shivamogga, Karnataka (2022 – 2026), 8.0 / 10 CGPA.
- Hackathon Award: Pine Labs AWS Hackathon Winner (1st Place) for PayStream.
- Publication: IJSREM Vol. 9, Issue 11 (Nov 2025) — Deep Learning-Based Soft Tissue Tumor Detection using GM-UNet.
- Certifications: AWS Academy Cloud Foundations / AWS Cloud Solution Architect, Introduction to Relational Databases (SQL) — IBM, AI & Machine Learning Fundamentals — Infosys Springboard, Software Engineering Essentials — Coursera.`,
    },
    {
        id: 'skills-inventory',
        title: 'Complete Technical Stack & Engineering Capabilities',
        category: 'skills',
        tags: ['skills', 'stack', 'tech', 'languages', 'frontend', 'backend', 'databases', 'ai', 'ml', 'cloud', 'devops', 'mobile', 'react', 'python', 'typescript', 'java', 'docker', 'aws'],
        aliases: ['what languages', 'what frameworks', 'tech stack', 'capabilities', 'tools'],
        content: `Full Technical Stack Inventory:
- Languages: Python, TypeScript, JavaScript, Java, SQL, C, PHP.
- Frontend & Mobile: React (18/19), Next.js (15/16), React Native & Expo (Android), Tailwind CSS, Vite, Three.js, TanStack Query, Zustand, Zod.
- Backend & APIs: FastAPI, Django & Django REST Framework, Node.js & Express, Spring Boot 3 (Java 21), Flask, REST APIs, JWT, RBAC, WebSockets/SSE streaming.
- Databases & Vector Stores: PostgreSQL, MySQL, MongoDB, Supabase, SQLite, ChromaDB, Qdrant Cloud.
- AI / ML & Agents: RAG pipelines, LLM tool/workflow agents, OpenAI API, Google Gemini (text & voice), Vapi (STT/TTS), LangChain, TensorFlow/Keras, PyTorch, OpenCV, Scikit-learn, Tesseract OCR.
- Cloud, Edge & DevOps: AWS (EC2, S3, RDS), Docker & multi-container orchestration, Nginx (SNI/SSL), Cloudflare Workers, GitHub Actions CI/CD, Linux administration, Terraform, Razorpay & Firebase Cloud Messaging.`,
    },
    {
        id: 'portfolio-architecture',
        title: 'This Portfolio Website Architecture (fportfolio)',
        category: 'portfolio',
        tags: ['portfolio', 'website', 'site', '3d', 'story', 'telemetry', 'lenis', 'three.js', 'tailwind', 'vite', 'assistant'],
        aliases: ['this site', 'this website', 'how was this built', 'live demo', 'demos'],
        content: `Portfolio Website & Live Demos:
- Live deployed links: Scritur AI (https://scritur.space), Field Sales Tracking (https://salestracking.edubricz.space/), RecruiterRisk (https://recruiter-risk.vercel.app), Portfolio (https://adarsha-kk-port.vercel.app/).
- This portfolio site (https://github.com/AdarshaAdi5379/fportfolio) is built with React 18, Vite 6, Tailwind CSS 3, Lenis smooth scrolling, and Three.js (a 1,400-particle GPU-morphing 3D Archive accessible via ?v=story or #story), plus a Live Client Telemetry inspector and this grounded Q&A assistant.`,
    },
])
