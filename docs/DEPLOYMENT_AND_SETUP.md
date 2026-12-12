# Adimire Ent — Deployment, Security & Admin Panel Guide

## 1. Stack Architecture

Adimire Ent runs on a unified **MERN** stack (`MongoDB` + `Express.js 5` + `React 18` + `Node.js`):
1. **`src/` (React + Vite + Tailwind CSS + R3F WebGL)**: Single-page application compiled into `dist/` via `npm run build`.
2. **`server/` (Express + Mongoose + Zod)**: REST API handling public catalog data, lead/demo/job intake, cookie-based JWT authentication, role-based access control (`ADMIN`, `EDITOR`, `CLIENT`), file uploads, and CMS persistence. Compiled into `dist-server/` and bundled to `api/index.js` via `npm run server:build`.
3. **`MongoDB` (Mongoose ODM)**: Persistent data store across serverless invocations and container restarts.

---

## 2. Security Controls Implemented

- **Password Hashing**: `bcryptjs` (salt work factor 12) for all account passwords and resets.
- **Authentication & Sessions**: Signed JWT cookies (`httpOnly`, `sameSite=lax`, `secure` in production). Never exposed in URL query strings or client storage.
- **Role-Based Authorization (Server-Side)**: `requireAuth`, `requireAdminOrEditor`, and `requireAdmin` middleware protect every admin and portal endpoint independently of UI routing.
- **Input Validation & Sanitization**:
  - `zod` schemas strictly validate payloads across auth, leads, demos, CMS collections, settings, and support tickets.
  - `sanitizeRequestInput` (`server/middleware/security.ts`) recursively strips keys starting with `$` or containing `.` (NoSQL injection defense) and neutralizes `<script>` / `javascript:` XSS payloads while keeping passwords untouched.
- **CSRF Origin Verification**: `verifyCsrfOrigin` enforces trusted `Origin`/`Referer` headers on cookie-authenticated state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) in production.
- **Upload Validation**: Binary uploads (resumes and Admin Media Library images) verify both MIME types and file magic bytes inside `multer` memory buffers before storage.
- **HTTP Headers & Rate Limiting**: `helmet` security headers, strict `CORS` origin allowlisting, and IP-based rate limiting on auth, forms, and admin mutations.
- **Audit Logging**: Privileged admin actions record structured entries in `AuditLogModel`.

---

## 3. Centralized Admin Panel Operations

Sign in at `/admin/login` with an `ADMIN` or `EDITOR` account.

- **`ADMIN` Role**: Full access to Overview, Homepage & About CMS, Services, Portfolio, Blogs/Insights, Testimonials, Media Library, Industries, Products, Inquiries, Demo Requests, Careers, Job Applications, Support Tickets, Users/Milestones/Documents, and Site/SEO/Social/Footer Settings.
- **`EDITOR` Role**: Editorial access to Overview, Homepage & About CMS, Services, Portfolio, Blogs/Insights, Testimonials, Media Library, Industries, and Products. Restricted system/CRM modules are blocked server-side with HTTP `403`.

### Workflow Highlights
1. **Preview Before Publishing**: Homepage & About (`/admin/pages`), Blogs (`/admin/content`), Services (`/admin/services`), Portfolio (`/admin/portfolio`), Testimonials (`/admin/testimonials`), and Site/SEO Settings (`/admin/settings`) include a built-in live preview before saving.
2. **Search, Filter & Safe Deletion**: Admin modules provide live search/filter controls and an accessible confirmation modal (`ConfirmDialog`) prior to destructive deletes.
3. **Instant Public Reflection**: Saving Homepage/About copy, Services, Testimonials, SEO metadata, Social Links, or Footer Content refreshes `SiteConfigProvider` and persists directly to MongoDB for all public visitors.

---

## 4. Environment Variables (`.env`)

Use `.env.example` as a template. Keep `.env` untracked locally and configure production values directly in your hosting dashboard:

```env
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/adimire_ent?retryWrites=true&w=majority"
PORT="5000"
VITE_API_URL=""
CLIENT_URL="https://adimire-website.vercel.app"
CORS_ORIGIN="https://adimire-website.vercel.app"
JWT_SECRET="replace-with-at-least-32-chars-cryptographic-random-secret"
NODE_ENV="production"
```

Optional initial admin provisioning (for a fresh database only):
```env
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="your-strong-min-12-char-password"
```

---

## 5. Verification Checklist Before Release

```bash
npm run typecheck
npm run build
npm run server:build
npm run test:e2e
```
