# Adimire Ent — Enterprise Website 2.0 Setup & Deployment Guide

This guide covers architecture, environment variables, local database setup, Supabase PostgreSQL migration + Row Level Security (RLS), Role-Based Access Control (RBAC), security controls, and known hosting limitations.

---

## 1. Architecture Overview

- **Framework**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **3D & Motion**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), GSAP, Framer Motion — lazy-loaded behind capability detection (`>= 768px`, no `prefers-reduced-motion`) with static SVG/CSS fallbacks on mobile and reduced-motion devices.
- **Database & Auth**:
  - **Active Application ORM**: Prisma (`prisma/schema.prisma`) configured for SQLite (`file:./dev.db`, automatically mirrored to `/tmp/dev.db` on Vercel serverless if running without external Postgres).
  - **PostgreSQL + Supabase Blueprint**: `supabase/migrations/001_enterprise_schema.sql` plus `@supabase/ssr` / `@supabase/supabase-js` clients in `src/lib/supabase/{client,server,admin}.ts`.
  - **Session Auth & RBAC**: Signed HTTP-only JWT cookies (`adimire_session_token` via `jose`) validated against live Prisma user records (`isActive`, `role`) on server pages (`src/lib/rbac.ts`), API handlers (`requireApiRole`), and Edge middleware (`src/middleware.ts`).

---

## 2. Environment Variables (`.env.example`)

Copy `.env.example` into `.env.local` for local overrides (never commit `.env` or `.env.local`):

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | Yes | Prisma connection string (`file:./dev.db` locally, or PostgreSQL URI in production). |
| `JWT_SECRET` | Yes (Prod) | High-entropy random secret used to sign `adimire_session_token` JWTs. |
| `NEXT_PUBLIC_APP_URL` | Yes | Canonical public origin (e.g. `https://adimire-website.vercel.app`) for metadata, OpenGraph, sitemap, and auth callbacks. |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional / Supabase | Supabase project URL (`https://<project>.supabase.co`). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional / Supabase | Public Supabase anonymous key for browser SSR client. |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional / Server Only | **Server-only** Supabase service-role secret (never expose via `NEXT_PUBLIC_*`). |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Optional | Enables outbound verification and password-reset emails when configured. |

---

## 3. Local Development Setup (Prisma + SQLite)

```bash
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm run dev
```

### Seeded Development Accounts (Rotate Before Production!)

| Role | Email | Default Dev Password | Portal Scope |
| :--- | :--- | :--- | :--- |
| `ADMIN` | `admin@adimire.com` | `admin123` | Full `/admin/**` operations, users/RBAC, inquiries, careers, settings, `/dashboard/**` |
| `EDITOR` | `editor@adimire.com` | `Editor@2026` | Editorial CMS (`/admin`, `/admin/content`, `/admin/portfolio`, `/admin/services`, `/admin/industries`, `/admin/products`), `/dashboard/**` |
| `CLIENT` | `client@adimire.com` | `Client@2026` | Personal portal (`/dashboard`, `/dashboard/inquiries`, `/dashboard/profile`) |

> **Security Warning**: Change or remove all default seeded accounts and set a strong `JWT_SECRET` in Vercel Environment Variables before opening production access.

---

## 4. Supabase PostgreSQL Migration & RLS

To provision the 9-table PostgreSQL schema in Supabase:

1. Open the **Supabase SQL Editor** for your project.
2. Execute `supabase/migrations/001_enterprise_schema.sql`, which creates:
   - `profiles`, `user_roles`, `services`, `portfolio_projects`, `inquiries`, `blog_posts`, `job_openings`, `job_applications`, `project_updates`
   - Primary/foreign keys, B-tree indexes, `updated_at` triggers, `public.has_role(...)`, and Row Level Security (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) policies enforcing `ADMIN`, `EDITOR`, and `CLIENT` isolation on the database layer.
3. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in Vercel project settings (and `DATABASE_URL` pointing to your Supabase Postgres pooler if switching Prisma's `provider` to `postgresql`).

---

## 5. RBAC Enforcement Summary

- **`CLIENT`**: Self-registration defaults strictly to `CLIENT` (`POST /api/auth/register` ignores any client-supplied `role`). `PATCH /api/dashboard/profile` returns `403` on any attempt to tamper with `role`. Blocked from `/admin/**` (`307` -> `/dashboard?error=forbidden`) and `/api/admin/**` (`403`).
- **`EDITOR`**: Can create/edit articles, portfolio items, services, and products, and read inquiries. Blocked from `/admin/users`, `/admin/inquiries`, `/admin/demos`, `/admin/careers`, `/admin/applications`, `/admin/settings` (`307` -> `/admin?error=admin_only`) and blocked from `ADMIN`-only mutations/deletions (`403`).
- **`ADMIN`**: Full access to user directory & role management (except modifying/deactivating/deleting own active admin session), client `ProjectUpdate` publishing, inquiries, careers, applications + resume downloads, content CMS, and site settings.

---

## 6. Security Controls & Honest Limitations

- **Input Validation & Spam Protection**: All forms (`inquirySchema`, `applicationJsonSchema`, `portfolioSchema`, `blogPostSchema`, `careerSchema`, etc.) validate strictly with Zod (`src/lib/validation.ts`). Public inquiry and career forms enforce per-IP rate limiting (`src/lib/rate-limit.ts`) and reject submissions carrying a populated `website_hp` honeypot field.
- **Resume Uploads**: `POST /api/applications` enforces max 5 MB, extension allowlist (`.pdf`, `.doc`, `.docx`), and file magic-byte inspection (`src/lib/resume-storage.ts`), storing files outside `public/` and serving downloads only through `ADMIN`-guarded `GET /api/applications/[id]/resume`.
- **Known Limitations on Serverless Hosting (Vercel Free / SQLite Fallback)**:
  1. **Outbound Email Delivery**: Outbound SMTP transport is not configured by default. Verification and password-reset endpoints generate cryptographically hashed tokens (`SHA-256`) stored in DB and honestly report when outbound mail transport is disabled (`deliveryConfigured: false`), rather than falsely claiming an email was sent.
  2. **SQLite & Local Filesystem Ephemerality**: When running on Vercel without an external PostgreSQL `DATABASE_URL` or Supabase Storage/S3 bucket, Prisma copies `prisma/dev.db` to `/tmp/dev.db` and uploaded resumes write to `/tmp/adimire-resumes`. Serverless `/tmp` resets across cold starts; connect managed PostgreSQL + object storage for durable multi-instance production persistence.
