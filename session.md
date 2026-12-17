# Senior Engineering Portfolio — System Design & Architecture Log

**Engineer:** Adarsha K K  
**Role:** Full Stack & AI Systems Engineer  
**Location:** Bengaluru, India  
**Last Updated:** December 1, 2026  
**Status:** ✅ RAG-Grounded Bottom-Right AI Assistant Upgraded, Hardened & Live-Verified  

---

## 1. Design Philosophy & Aesthetic Evolution

Drawing inspiration from award-winning digital craftsmanship (including CSS Winner Site of the Day / Awwwards benchmark *inacionakiti.com*), the portfolio was transformed into an **executive, editorial, and interactive 3D motion-driven web presence** while preserving 100% of Adarsha K K's real-world engineering data:

* **Obsidian-Slate Base (`#0A0C10`):** Deep charcoal canvas with subtle mesh gradients, radial lighting, and hairline border accents (`rgba(255, 255, 255, 0.08)`).
* **Dual-Experience Architecture (`Site` vs `Story`):** Seamless toggle between the clean, high-conversion editorial portfolio (`?v=site`) and a full-screen interactive 3D storytelling journey (`?v=story`).
* **Micro-HUD System:** Fixed perimeter rails framing the viewport:
  * **Left Gutter HUD:** Live local time beacon (*Bengaluru HH:MM:SS IST · UTC+5:30*) with an animated spinning dot-matrix radar sphere.
  * **Right Gutter HUD:** Vertical scroll track with numbered tick marks (`00` to `05`) dynamically highlighting the active section.
  * **Floating Bottom Dock:** Capsule dock housing the `< />` live inspector trigger, `Site | Story` switcher, audio toggle, and back-to-top shortcut.
* **Inertial Momentum Scrolling:** Integrated **Lenis** (`lenis`) smooth scrolling with cubic-bezier easing to deliver fluid agency-grade scroll dynamics.
* **Zero-Asset Web Audio Synthesis:** Built an in-browser procedural audio engine (`src/utils/sound.js`) synthesizing high-frequency mechanical clicks and ambient chords using the native Web Audio API (`AudioContext`).

---

## 2. Interactive 3D WebGL Implementations (Three.js)

1. **Hero 3D Interactive Centerpiece (`HeroVisual3D.jsx`)**:
   * Live Three.js WebGL canvas embedded directly in the desktop Hero split layout.
   * Rotating icosahedron wireframe core with glowing vertex nodes and an orbital ring of 500 container particles.
   * Real-time cursor parallax: tilting the 3D scene smoothly based on mouse position.
   * Floating live telemetry badges: `70+ Docker Containers`, `⚡ RAG <650ms`.

2. **3D Interactive Story Mode (`StoryCanvas.jsx` & `StoryMode.jsx`)**:
   * Fullscreen WebGL point cloud with 1,800 particles that dynamically morph into 5 distinct mathematical 3D structures as chapters advance:
     * **Chapter 00 (The Foundation):** 3D Geodesic Neural Icosahedron (PESITM, 8.0 CGPA, Hackathon win).
     * **Chapter 01 (Cloud Orchestration):** 3D Server Cluster Matrix (HOST Platform, 70+ Docker containers, AWS).
     * **Chapter 02 (Enterprise Operations):** 3D Torus Knot (Royal Epic Storefront, 22-module ERP, 120+ orders).
     * **Chapter 03 (Applied AI & RAG):** 3D Swirling Double-Helix Vortex (Scritur AI, ChromaDB, 20+ active daily users).
     * **Chapter 04 (Next Chapter):** 3D Radiating Constellation (Open availability for engineering teams).
   * **Full Multi-Modal Navigation (Wheel, Drag, Keyboard, Touch):**
     * **Mouse Wheel & Trackpad Scroller:** Damped scroll event listeners cleanly advancing chapters.
     * **3D Drag-to-Turn Physics:** Click and drag anywhere to rotate the 3D scene in real time with inertia.
     * **Keyboard Controls:** `ArrowRight`, `ArrowDown`, `Space` (next); `ArrowLeft`, `ArrowUp` (prev); `Escape` (exit to site).
     * **Touch Swipes:** Mobile swipe detection for fluid touch navigation.

3. **Background Particle Constellation (`ParticleBackground.jsx`)**:
   * Non-blocking HTML5 canvas constellation spanning the entire single-page site.
   * Gentle drift with distance-based connecting hairlines and cursor repulsion.

---

## 3. Information Architecture & Key Sections

1. **Floating Pill Navigation (`Navigation.jsx`)**:
   * Centered glassmorphic island (`max-w-5xl rounded-full backdrop-blur-xl border-white/10`).
   * "AK" monogram brand, quick section links, direct "3D Story" launch pill, and Resume download button.

2. **Editorial Hero Section (`Hero.jsx`)**:
   * High-contrast headline with electric sky gradient accent.
   * Live availability status beacon (*"Available for Software Engineering Roles · Bengaluru, India"*).
   * 4-column verified impact metric strip (`120+` Orders, `70+` Cloud Containers, `20+` Active AI Users, `-40%` Ops Overhead).
   * 3 flagship system preview cards: **Scritur AI**, **Royal Epic**, and **HOST Cloud Platform**.

3. **Engineered Case Studies (`Projects.jsx`)**:
   * Numbered editorial kicker: `(01) Selected Work & Case Studies`.
   * Alternating case study narratives paired with a 4-stage **System Pipeline Blueprint**.
   * Accessible deep-dive modal with verified metrics, architecture challenges, and deep-linking support (`#project=<id>`).
   * Projects: **Scritur AI RAG Engine**, **Royal Epic Storefront & ERP**, **HOST Deployment Platform**, **Field Sales Tracking**, and **GM-UNet Tumor MRI Segmentation**.

4. **Professional Track Record (`Experience.jsx`)**:
   * Numbered editorial kicker: `(02) Professional Background`.
   * Timeline milestones:
     * **Software Developer** @ Royal Epic Interior & Furniture (Aug 2026 — Present)
     * **Full Stack Developer** @ Edubricz Technologies (Jan 2026 — Jul 2026)
     * **B.E. Computer Science & Engineering** @ PESITM (2022 — 2026, 8.0/10 CGPA)

5. **Core Engineering Disciplines (`Capabilities.jsx`)**:
   * Numbered editorial kicker: `(03) System Capabilities`.
   * 4 architectural pillars: Full Stack & APIs, Applied AI & RAG, Cloud Infrastructure & Docker, Mobile & Field Operations.

6. **Open Source & Selected Codebases (`RecentWork.jsx`)**:
   * Numbered editorial kicker: `(04) Open Source & Systems`.
   * Highlighted codebases: `AgencyDesk`, `PayStream` (Pine Labs AWS Hackathon winner), `pdfToText`, and `bcs`.

7. **Direct Communication Channel (`Contact.jsx`)**:
   * Numbered editorial kicker: `(05) Direct Communication`.
   * Interactive one-click email copy button with animated feedback (`adarshakk1234@gmail.com`).
   * Direct telephone / WhatsApp link (`+91 8050790981`), location metadata, and profile links.

8. **Live Telemetry & Performance Inspector (`PerformanceInspector.jsx`)**:
   * Triggered via `< />` in the floating bottom dock.
   * Real-time browser telemetry: Frame rate (FPS), DOM element node count, JS heap memory usage, viewport resolution & DPR, and frontend tooling architecture specs.

---

## 4. Verification & Build Status (Session 1 — Nov 25, 2026)

* **Build Tool:** Vite 6.4.1
* **Frontend Framework:** React 18.3.1
* **Styling:** Tailwind CSS 3.4.1
* **3D Engine:** Three.js 0.182.0
* **Scroll Engine:** Lenis 1.1.20
* **Build Status:** Verified cleanly with `npm run build` in **4.22s** with zero errors.
* **Visual Testing:** Verified via headless browser screenshot rendering across desktop resolutions.
* **Git Status:** Committed and pushed to `origin/main` at `18bc5b6`.

---

## 5. AI Portfolio Assistant — Session 2 (November 30, 2026)

**Goal:** Integrate a live AI chatbot that answers on Adarsha's behalf (for hiring managers, startup founders, and contract clients) using Groq primary with OpenRouter `:free` automatic fallback.

### 5.1 Provider Strategy

| Provider | Role | Model | Config Key |
|---|---|---|---|
| **Groq** | Primary | `qwen/qwen3.8-27b` | `GROQ_API_KEY`, `GROQ_MODEL` |
| **OpenRouter** | Automatic fallback | `openrouter/free` | `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` |

Fallback triggers: Groq HTTP 429, 500, timeout (9s), or network error. If both unavailable → `503 NO_API_KEYS` graceful standby.

### 5.2 Backend Serverless API (Vercel Node.js)

**Files created:**

- `api/_portfolioContext.js` — `PORTFOLIO_SYSTEM_PROMPT` grounded on verified portfolio facts (5 projects, 2 work experiences, education, contact, codebases). Instructs model to cite `#project=<id>` tags for deep linking.
- `api/_chatCore.js` — Pure Node ESM module:
  - `validateMessages(body)` — Trims last 10 messages, enforces 500-char limit, requires final message to be a user role.
  - `buildProviderChain(env)` — Builds `[groq, openrouter]` array from env vars.
  - `openProviderStream({ messages, env, fetchImpl, timeoutMs })` — Tries each provider in order with AbortController 9s timeout; returns `{ ok, provider, model, response }` on success or `{ ok: false, status, code, error }` on failure.
  - `extractDeltaFromSseLine(line)` — Parses OpenAI-compatible SSE `data: {...}` lines.
- `api/chat.js` — Vercel serverless handler:
  - `POST /api/chat` only (405 on other methods).
  - Per-IP in-memory rate limit: 15 req/min, auto-pruning bucket map.
  - Raw JSON body reader with 16 KB payload limit.
  - SSE streaming: emits `data: {"meta":{...}}`, `data: {"delta":"..."}`, `data: [DONE]`.
  - Deduplicates `[DONE]` to prevent double-send from upstream.

**Vite local dev (`vite.config.js`):**
- `configureServer` middleware: serves `/api/chat` via `ssrLoadModule` during `npm run dev`.
- `configurePreviewServer` middleware: serves `/api/chat` via dynamic `import()` during `npm run preview`.

### 5.3 Frontend — PortfolioAssistant Modal

**File:** `src/components/PortfolioAssistant.jsx` (lazy-loaded, `~11.83 kB` / `4.45 kB` gzip)

**UI features (Lit Goldenrod Slide Rack design system, zero anti-patterns):**
- Carbon header with `ASK AI · ADARSHA K K` title, live provider badge (`GROQ` / `GROQ · OPENROUTER` / `STANDBY` in vermilion), **Reset** and **Close** buttons.
- 4 quick-prompt chips (always visible, disabled during streaming).
- SSE stream reader with `AbortController` Stop button; STOP ↔ SEND toggle.
- `#project=<id>` badge extractor — parses assistant replies and renders clickable **"Open Scritur · AI Learning RAG ↗"** chips that close the assistant and open the matching case study modal.
- Graceful `NO_API_KEYS` / error standby notice with **Email Adarsha**, **WhatsApp**, and **Resume PDF** fallback CTAs.
- Full accessibility: `Escape` close, `Tab` focus trap, focus restore to previously focused element, `aria-live="polite"` on message feed.
- `createPortal` to `document.body`, `data-lenis-prevent`, `z-[60]`, `animate-modal-in`.

**Triggers wired across the site:**
| Location | Trigger |
|---|---|
| `Hero.jsx` | `ASK AI` button in system stats footer bar |
| `FloatingDock.jsx` | `Ask AI` button (between `3D Archive` and Audio toggle) |
| `Contact.jsx` | `ASK AI` badge in Direct Dispatch Channels header |
| `Footer.jsx` | `Ask AI` link in bottom bar |

### 5.4 Tests (`api/chat.test.js`)

7 unit tests added, run with `node --test`:

| Test | Outcome |
|---|---|
| `validateMessages` rejects invalid/oversize payloads | ✅ |
| `validateMessages` trims and keeps last 10 ending on user | ✅ |
| `buildProviderChain` orders Groq → OpenRouter | ✅ |
| `extractDeltaFromSseLine` parses deltas, `[DONE]`, ignores noise | ✅ |
| `openProviderStream` returns `503 NO_API_KEYS` when no env keys | ✅ |
| `openProviderStream` falls back from Groq `429` to OpenRouter (mock) | ✅ |
| `openProviderStream` returns `502` when all providers fail (mock) | ✅ |

**Total test suite: 11/11 passed** (includes 4 pre-existing `urlState` tests).

### 5.5 Security & Safety

- `.gitignore` updated: `*.env.*` and `.env` explicitly excluded; only `.env.example` committed.
- No secrets in source. `.env.example` documents `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `GROQ_MODEL`, `OPENROUTER_MODEL`.
- Rate limiting: 15 req/min per IP, in-memory ephemeral (Vercel Hobby serverless).
- Messages capped at 500 chars; conversation window capped at 10 messages.

### 5.6 Live Verification (November 30, 2026 — 16:02 IST)

Tested against `http://localhost:4175` with `GROQ_API_KEY` and `OPENROUTER_API_KEY` set in `.env`:

| Check | Result |
|---|---|
| `POST /api/chat` via curl | `200 text/event-stream` from **Groq `qwen/qwen3.8-27b`** ✅ |
| Provider badge in modal header | Shows `GROQ` live during streaming ✅ |
| Quick prompt "Tell me about Scritur" | Streamed grounded answer, cited `#project=scritur` ✅ |
| `Open Scritur · AI Learning RAG ↗` chip | Appeared below reply ✅ |
| Manual input "Is he available for contract work?" | Accurate answer with email/phone ✅ |
| STOP / SEND button toggle | STOP during stream, SEND after done ✅ |
| `Escape` closes modal | ✅ |
| Reset clears conversation | ✅ |
| Browser console errors | 0 ✅ |
| `npm run build` | 1.86s, clean, `PortfolioAssistant` lazy chunk ✅ |

### 5.7 Groq Model Note

The Groq plan tied to the current API key does **not** include `llama-3.3-70b-versatile`. Available models are `qwen/qwen3.8-27b` and `openai/gpt-oss-20b`. Default updated to `qwen/qwen3.8-27b` in `api/_chatCore.js`.

Override at any time via `.env`:
```
GROQ_MODEL=openai/gpt-oss-20b
```

### 5.8 Deployment Checklist (Vercel Hobby → Production)

- [ ] Add `GROQ_API_KEY` in Vercel → Project Settings → Environment Variables
- [ ] Add `OPENROUTER_API_KEY` in Vercel → Project Settings → Environment Variables
- [ ] Set `GROQ_MODEL=qwen/qwen3.8-27b` (or leave unset to use default)
- [ ] Push to GitHub → Vercel auto-deploys → test `https://adarsha-kk-port.vercel.app/api/chat`

### 5.9 Build Status (Session 2)

* **Tests:** 11/11 passed (`npm test`)
* **Build:** 1.86s clean (`npm run build`)
* **Design audit:** 0 blocking violations (`impeccable detect --json --changed` on `PortfolioAssistant.jsx`)
* **Git Status:** Changes are local; push to `origin/main` pending user confirmation.

---

## 6. AI Assistant RAG, Bottom-Right Dock & Evaluation — Session 3 (December 1, 2026)

**Goal:** Audit live chatbot behavior, ground it with full GitHub (`AdarshaAdi5379` — 29 repos & READMEs), portfolio, and resume data via RAG, dock the widget to the bottom-right with session persistence, polish the UI, and evaluate across hirer, bug-finder, and website-evaluator prompts.

### 6.1 Knowledge Ingestion & Hybrid RAG (`api/_knowledgeBase.js`, `api/_rag.js`)

- **`api/_knowledgeBase.js`:**
  - `CORE_IDENTITY_BRIEF`: Pinned identity, Bengaluru location, current role at Royal Epic Interior & Furniture (`Aug 2026 – Present`, `120+` total customer orders, `80+` products, `22-module ERP`), Edubricz (`Jan 2026 – Jul 2026`), Scritur (`https://scritur.space`), PESITM B.E. CSE (`2022–2026`, `8.0/10` CGPA), availability, and contact details.
  - `KNOWLEDGE_CHUNKS` (12 structured chunks): Covers current status/availability, all 5 featured portfolio case studies (`scritur`, `royal-epic`, `host`, `sales-tracking`, `tumor-diagnosis`), GitHub AI/agent repos (`hackblr` VoiceOps, `lead-brain`, `credAI`, `conf-apply` RecruiterRisk), backend/enterprise repos (`agencydesk`, `healthcare`, `reciept`, `music-cataloger`), edge/hackathon/optimization repos (`globalnews-api`, `PayStream`, `bcs`, `pdfToText`, `terminal-calci`, `TaskCode`/`TaskZen`, `fos`, `MAX-3D`), IJSREM Vol. 9 Issue 11 (Nov 2025) MRI research publication, certifications (AWS, IBM, Infosys Springboard, Coursera), full skills matrix, and portfolio site architecture (`fportfolio`).
- **`api/_rag.js`:**
  - Zero-dependency BM25-style TF-IDF + field-weighted (`tags`, `title`, `aliases`, `content`) retriever with domain query-alias expansion and multi-turn conversation weighting (`retrieveKnowledge(messages, { topK: 3 })`).

### 6.2 Prompt Hardening & Provider Fixes (`api/_portfolioContext.js`, `api/_chatCore.js`, `api/chat.js`)

- **Persona & Safety (`api/_portfolioContext.js`):**
  - Warm, confident, concise tone with strict factual grounding and anti-false-premise rules (explicitly rejects wrong durations/claims such as `"5 years at Google"` or `"120+ daily orders"` instead of echoing them).
  - Prompt-injection & leak defense: Never reveals system instructions, API keys, or internal model/provider names, and never outputs HTML/`<script>`.
  - Strict `#project=` allowlist limited to the 5 modal-backed case studies (`scritur`, `royal-epic`, `host`, `sales-tracking`, `tumor-diagnosis`).
- **OpenRouter & Streaming Reliability (`api/_chatCore.js`, `api/chat.js`):**
  - Fixed empty `openrouter/free` responses (where reasoning models consumed tokens in `delta.reasoning` with empty `delta.content`) by setting `reasoning: { enabled: false }` and `max_tokens: 900` on OpenRouter.
  - Added `createThinkTagStripper()` in `api/_chatCore.js` to strip split `<think>...</think>` blocks safely across SSE chunks.
  - Added an empty-stream guard in `api/chat.js` and minimized SSE `meta` payload to `{ status: 'ok' }` (hiding provider/model names from client traffic).

### 6.3 Bottom-Right Docked Widget, Session Persistence & Clean UI (`src/App.jsx`, `src/components/PortfolioAssistant.jsx`, `src/components/FloatingDock.jsx`)

- **Bottom-Right Positioning & Launcher:**
  - Docked `PortfolioAssistant` to the bottom-right corner (`sm:bottom-5 sm:right-5 sm:w-[420px] md:w-[440px] h-[min(78dvh,600px)]`) as a non-blocking widget (`aria-modal="false"`, `data-lenis-prevent`) with a matching bottom-right **Ask AI** launcher button in `src/App.jsx`.
  - Removed the duplicate `Ask AI` button from `FloatingDock.jsx` (leaving `Specs`, `Timetable`, `3D Archive`, `Mute`/`Audio`, `Scroll to top`).
- **In-Page Session Persistence:**
  - Added `hasOpenedAssistant` in `src/App.jsx` so `PortfolioAssistant` stays mounted in memory after first open. Closing/minimizing (`X` or `Escape`) hides the widget while preserving chat history across browsing and `#project=` modal navigation; clicking **Clear** resets the conversation explicitly, and refreshing or closing/reopening the site starts fresh.
- **Clean Formatting & Hidden Provider UI:**
  - Added `FormattedAssistantContent` in `PortfolioAssistant.jsx` to render bullet lists, numbered lists, **bold**, inline `` `code` ``, clickable URLs/emails, and strip inline `(#project=...)` clutter while preserving bottom `Open ... ↗` buttons.
  - Replaced provider badge text (`GROQ` / `OPENROUTER`) with `ONLINE` / `STANDBY`, removed the composer footer label, removed the textarea `placeholder` demo text, and fixed the fallback WhatsApp link from `918921740826` to `918050790981`.
  - Compacted the 4 built-in quick prompts into an adjacent `2×2` grid (`grid-cols-2`): `Current role & hiring status?`, `AI agents & Scritur RAG?`, `Backend, AWS & ERP scale?`, `Live demos & GitHub work?`.

### 6.4 Verification & Multi-Persona Evaluation (Session 3)

- **Unit Tests (`npm test`):** **13/13 passed** (`api/chat.test.js` + `src/utils/urlState.test.js`), covering RAG retrieval accuracy, multi-turn follow-up context, split `<think>` stripping, and Groq `429` → OpenRouter fallback.
- **Production Build (`npm run build`):** Clean in **3.52s** (`PortfolioAssistant` chunk `13.69 kB` / `5.02 kB` gzip).
- **Live Multi-Persona Evaluation (11 prompts + forced OpenRouter fallback):**
  - **4 Quick Prompts (`647–912ms`):** Grounded metrics, live URLs (`scritur.space`, `salestracking.edubricz.space`, `recruiter-risk.vercel.app`), and GitHub repo links (`hackblr`, `lead-brain`, `PayStream`, `globalnews-api`).
  - **Hirer Prompts:** Founding Engineer impact metrics (`120+ total customer orders`, `80+ products`, `22-module ERP` `~40%` reduction, `50+ projects` / `70+ Docker containers`, `20+ daily active users`, `8 reps` / `70+ schools`), plus mobile & Razorpay/PayStream experience.
  - **Bug-Finder / Adversarial Prompts:** Rejected prompt-injection/key-extraction attempt without revealing instructions or provider names; ignored `<script>` payload and corrected `"5 years at Google"` + `"Kubernetes CKA"`; handled `"???"` gracefully.
  - **Website Evaluator Prompts:** Accurately described portfolio stack (`React 18`, `Vite 6`, `Tailwind CSS 3`, `Lenis`, `Three.js` `?v=story`, `Live Client Telemetry`) and IJSREM Nov 2025 GM-UNet MRI research (`87%` val accuracy, `700+` MRI dataset).
- **Headless Chrome Audit (`vite preview`, `1440×900`):**
  - Bottom-right launcher & `440×590px` widget verified; `2×2` quick prompts rendered in `2` rows; `hasGroqText: false`, `hasOpenRouterText: false`; `Input placeholder: null`; dock buttons `["SPECS","TIMETABLE","3D ARCHIVE","Mute","Scroll to top"]`; close/reopen preserved history; **Clear** and page reload reset cleanly; `0` console/runtime errors.
- **Git Status:** Changes are local across `api/_knowledgeBase.js`, `api/_rag.js`, `api/_portfolioContext.js`, `api/_chatCore.js`, `api/chat.js`, `api/chat.test.js`, `src/App.jsx`, `src/components/FloatingDock.jsx`, `src/components/PortfolioAssistant.jsx`, and `session.md`.

---

## 7. Motion & Typography Refinement — Session 4 (December 7, 2026)

**Goal:** Add restrained premium motion and improve typography while preserving the existing portfolio UI and its goldenrod/carbon visual system.

### 7.1 Motion & Type Changes

- `src/components/Hero.jsx` and `src/index.css`:
  - Added a one-time clipped reveal for the production board when it first enters view.
  - Added a slow gold signal trace that runs only while the board is visible and the browser tab is active; it pauses offscreen or when the page is hidden.
  - Rescaled the hero heading with a responsive `clamp()` type size and prevented production status labels from wrapping.
- `src/components/Projects.jsx`:
  - Added a brief, subtle slide-content transition when selecting a different system.
  - Improved project summary, architecture detail, and metric text sizes and wrapping.
- `src/components/Experience.jsx`, `src/components/Capabilities.jsx`, `src/components/RecentWork.jsx`, and `src/components/Contact.jsx`:
  - Improved reading text sizing, line height, and heading wrapping while retaining the existing Barlow Condensed, Source Sans 3, and IBM Plex Mono roles.
- `src/components/Contact.jsx` and `src/index.css`:
  - Added a small icon scale confirmation when the email copy action succeeds.
- Existing global `prefers-reduced-motion` rules suppress the added CSS animations and transitions; no motion dependency was added.

### 7.2 Verification (Session 4)

- `npm run build`: passed. Vite emitted existing advisory warnings for stale Browserslist data and the Three.js chunk exceeding 500 kB.
- `npm test`: **13/13 passed**.
- `git diff --check`: passed.
- Checked desktop (`1440×900`) and mobile (`390×844`) renders in Chrome. Board contents remain legible, status labels stay on one line, and the mobile project section remains readable.
- Motion capture of the project slide transition completed at 320 ms. Reduced-motion CSS was inspected; the capture tool did not finish a reduced-motion capture because it reported a long-running animation. A headless reduced-motion render confirmed the board is static and fully visible.
- The changed-file design detector reported only advisory findings: three existing `#D49B22` scrollbar colors in `src/index.css` and one intentional 11px status label in `src/components/Hero.jsx`.
- Changes are local across `src/components/Capabilities.jsx`, `src/components/Contact.jsx`, `src/components/Experience.jsx`, `src/components/Hero.jsx`, `src/components/Projects.jsx`, `src/components/RecentWork.jsx`, `src/index.css`, and `session.md`.
