# Adarsha K K — Developer Portfolio

An editorial personal portfolio website built with React, Vite, and Tailwind CSS, featuring production-ready engineering work, AI integrations, and cloud infrastructure projects.

## Visual Design & Architecture
- **Editorial Layout** — Fluid typography (`clamp()`), generous whitespace, and asymmetric grid structure.
- **Palette** — Minimalist editorial theme with subtle neutral surface tones (`#FFFFFF`, `#F6F6F6`, `#141414`, `#8C8C8C`) and restrained accent highlights (`#D9E1C5`).
- **Interactive Showcases** — High-performance scroll-driven transforms (`requestAnimationFrame`), accessible deep-linked case study modals, and full keyboard navigation.
- **Production Developer Proof** — Verified metrics, real project case studies, and authentic commercial experience.

## Sections
1. **Header & Navigation** — Quick contact metadata (`WRITE ME`, `CALL ME`) and section navigation.
2. **Hero** — Value proposition, freelance availability, and interactive 3D perspective showcase.
3. **About** — Engineering philosophy, capabilities matrix, and background.
4. **Experience Timeline** — Numbered career milestones across software development, Edubricz Technologies internship, freelancing, and education.
5. **Top Services** — Horizontal service rows across Full Stack, AI/ML, Cloud Infrastructure, and Technical Consulting.
6. **How I Build** — 4-stage architectural workflow from concept to monitoring.
7. **Featured Projects** — Detailed alternating case studies (Royal Epic Interior, Scritur AI, HOST PaaS, RecruiterRisk, GM-UNet Tumor Diagnosis) with modal deep-dives.
8. **Selected Results** — Verified outcomes (120+ orders, 40% manual reduction, 80+ Razorpay transactions, 50s deploy provisioning).
9. **Recent Work** — Open-source repositories and hackathon builds.
10. **Contact & Footer** — Prominent conversion channels and social links.

## Tech Stack
- **Frontend Framework:** React 18
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Contact
- **Email:** adarshakk1234@gmail.com
- **Phone:** +91 8050790981
- **LinkedIn:** [linkedin.com/in/adarshakk](https://linkedin.com/in/adarshakk)
- **GitHub:** [github.com/AdarshaAdi5379](https://github.com/AdarshaAdi5379)

## Search discovery after deployment

Build the deployed revision with `npm run build`. From the same persistent checkout run
`npm run indexnow -- --dry-run` to inspect changes, then `npm run indexnow` to submit.
The first submission covers the full production inventory. Preserve the ignored
`.indexnow.local` file between releases for deduplication and removal detection.
A missing file starts a fresh inventory. Removed pages must return 404 or 410.
The command checks production HTML and the public key before sending. HTTP 202
means verification is pending. Submission does not guarantee indexing.
