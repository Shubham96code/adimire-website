# Adimire Ent — Full-Stack MERN Web Application & Centralized Admin Panel

Full-stack **MERN (MongoDB, Express.js, React, Node.js)** corporate website, interactive WebGL experience, client portal, and centralized content/operations **Admin Panel** for **Adimire Ent** (Pune, India).

---

## Architecture Overview

- **Frontend (`src/`)**: React 18 + TypeScript + Vite + Tailwind CSS + Three.js (`@react-three/fiber` / `@react-three/drei`) + Framer Motion.
- **Backend (`server/`)**: Express.js 5 + TypeScript + Mongoose (MongoDB ODM) + Zod validation + Helmet + CORS + Rate Limiting + NoSQL/XSS Input Sanitization + CSRF Origin Validation.
- **Database (`MongoDB`)**: MongoDB Atlas (or local MongoDB) storing users, sessions/tokens, inquiries, demo requests, services, portfolio projects, blog articles, testimonials, media assets, careers, applications, support tickets, client project updates/documents, audit logs, and site/SEO settings.
- **Serverless Production Entry (`api/index.js`)**: Compiled CommonJS Express handler bundle generated via `npm run server:build` (`esbuild`), serving `/api/*` routes and SPA fallback seamlessly on Vercel.

---

## Key Portals & Routes

### Public Website Routes
- `/` — Homepage (Interactive Three.js WebGL particle hero, dynamic live CMS copy, services, testimonials, portfolio highlights, CTA)
- `/about` — Company story, mission, vision, and studio contact details (CMS-managed)
- `/services` & `/services/:slug` — Engineering capabilities catalog (CMS-managed)
- `/solutions`, `/industries`, `/industries/:slug` — Industry & enterprise solution architecture pages
- `/portfolio` & `/portfolio/:slug` — Audited case prototypes & project registry (CMS-managed)
- `/products` & `/products/:slug` — Software suites & product showcase
- `/insights` & `/insights/:slug` — Engineering articles & blog posts (CMS-managed)
- `/careers`, `/careers/:slug`, `/careers/apply` — Active job openings & application portal with resume upload
- `/contact` & `/demo` — Project inquiry intake & walkthrough scheduling backed by MongoDB

### Client Portal Routes (`/login`, `/register`, `/dashboard`)
- `/dashboard` — Client project overview
- `/dashboard/projects` — Live project milestone tracker
- `/dashboard/documents` — Secure shared deliverables download vault
- `/dashboard/inquiries` & `/dashboard/support` — Inquiry history & engineering support desk
- `/dashboard/profile` — Account & password settings

### Centralized Admin Panel (`/admin/login`, `/admin`)
- `/admin/login` — Dedicated role-gated Admin & Editor sign-in console
- `/admin` — Dashboard metrics (inquiries, projects, services, blogs, demos, testimonials, media, audit log, quick actions)
- `/admin/pages` — **Homepage & About Us CMS** (with live Preview Before Publishing)
- `/admin/services` — Services CMS (Create/Edit/Preview/Delete/Search)
- `/admin/portfolio` — Portfolio & Prototypes CMS (Create/Edit/Preview/Delete/Search)
- `/admin/content` — Blogs & Insights CMS (Create/Edit/Preview/Delete/Search/Filter)
- `/admin/testimonials` — Testimonials CMS (Create/Edit/Preview/Publish/Delete)
- `/admin/media` — Media Library (Validated image upload stored in MongoDB, copy asset URL, Delete)
- `/admin/industries` & `/admin/products` — Industries & Product Suites CMS
- `/admin/inquiries` & `/admin/demos` — Contact inquiries & demo walkthrough queue (`ADMIN`)
- `/admin/careers` & `/admin/applications` — Job listings, resume downloads & applicant pipeline (`ADMIN`)
- `/admin/support` & `/admin/users` — Support tickets, RBAC user roles, client milestones & document vault (`ADMIN`)
- `/admin/settings` — **Global Site Settings, SEO Metadata, Social Media Links & Footer CMS** (`ADMIN`)

---

## Local Installation & Setup

### Prerequisites
- Node.js `>= 20.19.0`
- npm `>= 10`
- MongoDB Atlas connection URI (or local MongoDB instance)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and populate your own credentials (never commit `.env` to Git):
```bash
cp .env.example .env
```

Required production variables:
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — Random cryptographic secret (`>= 32` characters)
- `CORS_ORIGIN` / `CLIENT_URL` — Deployed public origin URL

Optional variables:
- `PORT` — Express API port in development (defaults to `5000`)
- `VITE_API_URL` — Leave empty (`""`) on unified deployments; set to backend origin when hosting frontend & backend separately
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — One-time initial Admin bootstrap credentials (`password >= 12 chars`), created only if no account with that email exists yet
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — Optional transactional email notifications

### 3. Seed Baseline Public Catalog Content
```bash
npm run seed
```
*(In development/test only, you may set `SEED_DEMO_ACCOUNTS="true"` locally if you want non-production sample test accounts; never enable that in production.)*

### 4. Start Development Servers
```bash
npm run dev
```
- Frontend Vite Dev Server: `http://localhost:3000` (proxies `/api` and `/uploads` to Express)
- Express API Server: `http://localhost:5000`

---

## Testing & Build Verification

### Run End-to-End Automated Test Suite
The E2E suite spins up an isolated in-memory MongoDB instance (`mongodb-memory-server`), boots the compiled Express server, and verifies health checks, public APIs, lead/demo/career forms, authentication cookies, RBAC enforcement, CMS CRUD (pages, services, portfolio, blogs, testimonials, media upload, settings/SEO/footer), security sanitization, and client portal flows:

```bash
npm run typecheck
npm run build
npm run server:build
npm run test:e2e
```

---

## Production Deployment Notes

- On Vercel (connected to `Shubham96code/adimire-website`), configure `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_URL`, and `CORS_ORIGIN` in Project Environment Variables.
- Run `npm run server:build` after any edit in `server/` so `dist-server/` and `api/index.js` remain synchronized with TypeScript sources before pushing.
- Always manage live Admin passwords via `ADMIN_EMAIL`/`ADMIN_PASSWORD` environment variables or authenticated password reset/change endpoints; never hardcode credentials in source control.
