# ADIMIRE ENT — Unified All-in-One Corporate Technology Platform

> **Official Website:** [www.adimire.com](https://www.adimire.com)  
> **Architecture:** **Unified All-In-One Flagship Experience** with Smooth Anchor Navigation, In-Page Interactive Detail Modals, and Zero-Reload Workflow.

---

## 🏛️ Unified All-In-One Architecture

Instead of scattering the experience across disjointed separate links, the entire Adimire Ent digital platform is now unified into **one seamless, cohesive web experience** on `http://localhost:3000`.

### 🧭 Smooth Anchor Navigation
The floating glass navigation bar tracks scroll position (ScrollSpy) and smoothly glides to each respective section:
- **`#hero`** — Enterprise Hero with live telemetry, pipeline monitor, and dual CTAs.
- **`#about`** — Corporate Manifesto, Core Mission, Vision, and 4 Architectural Tenets.
- **`#services`** — 8 Engineering Capabilities in an asymmetric spotlight layout + In-Page Specification Modals.
- **`#products`** — Strategic Dark Canvas Showcase with 6 interactive products and realistic dashboard mockups.
- **`#industries`** — 7 Vertical Industry Roadmaps (Healthcare, Agriculture, Real Estate, Retail, Hospitality, Education, FinTech).
- **`#portfolio`** — Featured Case Studies with Problem, Solution, Architecture & verified metrics + Case Study Modal.
- **`#process`** — 6-Phase Agile Delivery Timeline (`01 Discover` through `06 Optimize`).
- **`#why-us`** — 6 Competitive Advantages & enterprise SLA commitments.
- **`#insights`** — Technology Perspectives & Research with In-Page Article Reader Modals.
- **`#careers`** — Company Perks, Culture & Open Positions + In-Page Candidate Application Modal.
- **`#demo`** — Embedded Live Platform Demo Scheduler connected to `/api/demos`.
- **`#contact`** — Direct Architect Project Intake Brief & NDA Guarantee connected to `/api/leads`.

---

## ⚡ In-Page Interactive Modals (Zero Page Reload)
Visitors never have to bounce away to separate pages or lose their scroll position:
1. **Service Blueprint Modal**: View full deliverables, code specs, and launch a project inquiry pre-filled with that service.
2. **Product Specs Modal**: Deep dive into the architecture, stack, and schedule a walkthrough.
3. **Case Study Modal**: Complete breakdown of the enterprise challenge, engineered solution, and verified results.
4. **Insight Article Reader**: Read the full thought-leadership whitepaper directly inside a focused modal.
5. **Job Application Modal**: Submit resumes, portfolios, and cover letters directly for any open role.

---

## 🛠️ Technology Stack & Running Locally

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14.2 App Router (React Server Components + Client Islands) |
| **Language** | TypeScript (Strict mode) |
| **Styling** | Tailwind CSS + Frosted Glass Plugins (`globals.css`) |
| **Interactions** | Framer Motion & Native GPU Smooth Scrolling |
| **Database** | Prisma ORM with SQLite (`prisma/dev.db`) |
| **Auth & Security** | Cryptographic JWT session cookies (`jose`), `bcryptjs`, and Zod validation |

### 🚀 Localhost Commands
```bash
# Start local development server (Active on Port 3000)
npm run dev

# Or run the production build
npm run build
npm start
```

### 🔐 Admin Console
- **URL:** `http://localhost:3000/admin`
- **Email:** `admin@adimire.com`
- **Password:** `admin123`
