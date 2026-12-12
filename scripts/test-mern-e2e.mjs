import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { MongoMemoryServer } from 'mongodb-memory-server';

const PORT = 5051;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const PDF_BYTES = Buffer.from(
  '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n',
  'ascii'
);

class CookieClient {
  constructor() {
    this.cookies = new Map();
  }

  captureCookies(res) {
    const rawList =
      typeof res.headers.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : res.headers.get('set-cookie')
          ? [res.headers.get('set-cookie')]
          : [];
    for (const entry of rawList) {
      if (!entry) continue;
      const [pair, ...attrs] = entry.split(';');
      const eqIdx = pair.indexOf('=');
      if (eqIdx === -1) continue;
      const name = pair.slice(0, eqIdx).trim();
      const val = pair.slice(eqIdx + 1).trim();
      const isExpired = attrs.some((a) => /^max-age=0/i.test(a.trim())) || val === '';
      if (isExpired) {
        this.cookies.delete(name);
      } else {
        this.cookies.set(name, val);
      }
    }
  }

  cookieHeader() {
    if (this.cookies.size === 0) return undefined;
    return Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  }

  async request(pathname, options = {}) {
    const headers = new Headers(options.headers || {});
    const cookieStr = this.cookieHeader();
    if (cookieStr) headers.set('Cookie', cookieStr);

    const res = await fetch(`${BASE_URL}${pathname}`, {
      ...options,
      headers,
      redirect: 'manual',
    });
    this.captureCookies(res);
    return res;
  }

  async json(pathname, options = {}) {
    const res = await this.request(pathname, options);
    const data = await res.json().catch(() => ({}));
    return { res, data };
  }
}

async function waitForHealth() {
  let lastHealth = null;
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${BASE_URL}/api/health`);
      if (res.ok) {
        const json = await res.json();
        lastHealth = json;
        if (json?.mongodb?.connected === true) {
          return json;
        }
      }
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(
    `Timed out waiting for Express + MongoMemoryServer health endpoint. Last health: ${JSON.stringify(lastHealth)}`
  );
}

async function run() {
  const serverEntry = path.resolve(process.cwd(), 'dist-server/server/index.js');
  assert.ok(fs.existsSync(serverEntry), 'Expected built server at dist-server/server/index.js');

  console.log('[E2E] Starting MongoMemoryServer...');
  const mongod = await MongoMemoryServer.create();
  const mongoUri = mongod.getUri('adimire_mern_e2e');

  let serverProc = null;
  const serverLogs = [];
  const e2eAdminPassword = `Adimire-${crypto.randomBytes(8).toString('hex')}`;
  const e2eEditorPassword = `Editor-${crypto.randomBytes(8).toString('hex')}`;
  const e2eClientPassword = `Client-${crypto.randomBytes(8).toString('hex')}`;

  try {
    console.log('[E2E] Booting Express server on port', PORT);
    serverProc = spawn(process.execPath, [serverEntry], {
      cwd: process.cwd(),
      env: {
        ...process.env,
        PORT: String(PORT),
        MONGODB_URI: mongoUri,
        JWT_SECRET: `e2e-${crypto.randomBytes(24).toString('hex')}`,
        NODE_ENV: 'test',
        SEED_DEMO_ACCOUNTS: 'true',
        E2E_ADMIN_PASSWORD: e2eAdminPassword,
        E2E_EDITOR_PASSWORD: e2eEditorPassword,
        E2E_CLIENT_PASSWORD: e2eClientPassword,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    serverProc.stdout.on('data', (d) => serverLogs.push(d.toString()));
    serverProc.stderr.on('data', (d) => serverLogs.push(d.toString()));

    const health = await waitForHealth();
    assert.equal(health.ok, true);
    assert.equal(health.service, 'adimire-ent-mern');
    assert.equal(health.database.active, 'mongodb-mongoose');
    assert.equal(health.mongodb.connected, true);
    assert.equal(health.security.jwtConfigured, true);
    assert.ok(health.database.users >= 3, 'Expected auto-seeded ADMIN/EDITOR/CLIENT users');
    console.log('[E2E] 1/7 Health & MongoDB seed verified:', health.database);

    // 2. Public SPA, SEO & catalog routes
    const anon = new CookieClient();
    for (const staticPath of ['/', '/about', '/services', '/admin/login', '/robots.txt', '/sitemap.xml']) {
      const res = await anon.request(staticPath);
      assert.equal(res.status, 200, `Expected 200 for ${staticPath}`);
    }
    const home = await anon.json('/api/public/home');
    assert.equal(home.res.status, 200);
    assert.ok(Array.isArray(home.data.projects) && home.data.projects.length > 0);
    assert.ok(Array.isArray(home.data.articles) && home.data.articles.length > 0);
    assert.ok(Array.isArray(home.data.products) && home.data.products.length > 0);

    const servicesList = await anon.json('/api/services');
    assert.equal(servicesList.res.status, 200);
    assert.equal(servicesList.data.services.length, 8);

    const serviceDetail = await anon.json('/api/services/slug/web-development');
    assert.equal(serviceDetail.res.status, 200);
    assert.equal(serviceDetail.data.service.slug, 'web-development');

    const productsList = await anon.json('/api/products');
    assert.equal(productsList.res.status, 200);
    assert.equal(productsList.data.products.length, 7);

    const productDetail = await anon.json('/api/products/slug/real-estate-management');
    assert.equal(productDetail.res.status, 200);

    const industriesList = await anon.json('/api/industries');
    assert.equal(industriesList.res.status, 200);
    assert.equal(industriesList.data.industries.length, 7);

    const industryDetail = await anon.json('/api/industries/slug/real-estate');
    assert.equal(industryDetail.res.status, 200);

    const portfolioList = await anon.json('/api/portfolio');
    assert.equal(portfolioList.res.status, 200);
    assert.equal(portfolioList.data.projects.length, 6);

    const portfolioDetail = await anon.json('/api/portfolio/slug/propspace-real-estate-platform');
    assert.equal(portfolioDetail.res.status, 200);

    const blogsList = await anon.json('/api/blogs');
    assert.equal(blogsList.res.status, 200);
    assert.equal(blogsList.data.posts.length, 4);

    const careersList = await anon.json('/api/careers');
    assert.equal(careersList.res.status, 200);
    assert.equal(careersList.data.careers.length, 5);
    const activeCareerId = careersList.data.careers[0].id;
    console.log('[E2E] 2/7 Public catalog & SEO endpoints verified.');

    // 3. Public forms (Lead, Demo, Job Application with PDF upload)
    const leadRes = await anon.json('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'E2E Prospective Client',
        email: 'prospect@example.com',
        company: 'Pune Tech Labs',
        phone: '+91 9822001122',
        service: 'Web Development',
        budget: 'INR 3L - 8L',
        message: 'Testing full-stack MERN lead intake persistence in MongoDB.',
        source: 'e2e_test',
      }),
    });
    assert.equal(leadRes.res.status, 200, `Lead post failed: ${JSON.stringify(leadRes.data)}`);
    const createdLeadId = leadRes.data.lead.id;

    const demoRes = await anon.json('/api/demos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'E2E Demo Evaluator',
        email: 'demo-eval@example.com',
        phone: '+91 9822003344',
        company: 'Adimire Partner',
        product: 'Adimire PropSpace™',
        teamSize: '15-30',
        preferredDate: '2026-12-20',
        message: 'Scheduling PropSpace walkthrough.',
      }),
    });
    assert.equal(demoRes.res.status, 201, `Demo post failed: ${JSON.stringify(demoRes.data)}`);

    const appForm = new FormData();
    appForm.append('careerId', activeCareerId);
    appForm.append('fullName', 'E2E Engineering Applicant');
    appForm.append('email', 'applicant@example.com');
    appForm.append('phone', '+91 9811223344');
    appForm.append('portfolioUrl', 'https://github.com/example');
    appForm.append('coverLetter', 'Excited to contribute across React, Express, and MongoDB.');
    appForm.append('resumeFile', new Blob([PDF_BYTES], { type: 'application/pdf' }), 'e2e-resume.pdf');

    const appRes = await anon.json('/api/applications', {
      method: 'POST',
      body: appForm,
    });
    assert.equal(appRes.res.status, 201, `Application post failed: ${JSON.stringify(appRes.data)}`);
    const createdAppId = appRes.data.application.id;
    console.log('[E2E] 3/7 Lead, Demo, and Multipart PDF Job Application persisted.');

    // 4. Auth lifecycle
    const regEmail = `e2e-client-${Date.now()}@example.com`;
    const newClient = new CookieClient();
    const regRes = await newClient.json('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'E2E Registered Client',
        email: regEmail,
        company: 'E2E Ventures',
        phone: '+91 9876501234',
        password: 'TestUser@2026',
        confirmPassword: 'TestUser@2026',
      }),
    });
    assert.equal(regRes.res.status, 201, `Register failed: ${JSON.stringify(regRes.data)}`);

    const meRes = await newClient.json('/api/auth/me');
    assert.equal(meRes.res.status, 200);
    assert.equal(meRes.data.authenticated, true);
    assert.equal(meRes.data.user.role, 'CLIENT');

    const logoutRes = await newClient.json('/api/auth/logout', { method: 'POST' });
    assert.equal(logoutRes.res.status, 200);
    const meAfterLogout = await newClient.json('/api/auth/me');
    assert.equal(meAfterLogout.data.authenticated, false);

    const forgotRes = await anon.json('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: regEmail }),
    });
    assert.equal(forgotRes.res.status, 200);

    const client = new CookieClient();
    const clientLogin = await client.json('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@adimire.com', password: e2eClientPassword }),
    });
    assert.equal(clientLogin.res.status, 200);

    const editor = new CookieClient();
    const editorLogin = await editor.json('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'editor@adimire.com', password: e2eEditorPassword }),
    });
    assert.equal(editorLogin.res.status, 200);

    const admin = new CookieClient();
    const adminLogin = await admin.json('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@adimire.com', password: e2eAdminPassword }),
    });
    assert.equal(adminLogin.res.status, 200);
    console.log('[E2E] 4/7 Auth lifecycle (Register, Me, Logout, Login, ForgotPassword) verified.');

    // 5. Client Portal APIs
    const dashOverview = await client.json('/api/dashboard/overview');
    assert.equal(dashOverview.res.status, 200);
    assert.ok(Array.isArray(dashOverview.data.projectUpdates));

    const dashInq = await client.json('/api/dashboard/inquiries');
    assert.equal(dashInq.res.status, 200);
    const dashProj = await client.json('/api/dashboard/projects');
    assert.equal(dashProj.res.status, 200);

    const escRes = await client.json('/api/dashboard/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Demo Client Account', role: 'ADMIN' }),
    });
    assert.equal(escRes.res.status, 403, 'Expected role escalation attempt to return 403');

    const profileRes = await client.json('/api/dashboard/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Demo Client Account',
        company: 'Evaluation Workspace Updated',
        jobTitle: 'VP Engineering',
        bio: 'Updated during E2E test.',
      }),
    });
    assert.equal(profileRes.res.status, 200);

    const docForm = new FormData();
    docForm.append('projectName', 'E2E Client Portal Vault');
    docForm.append('title', 'Architecture Spec PDF');
    docForm.append('category', 'ARCHITECTURE');
    docForm.append('notes', 'Uploaded during automated verification');
    docForm.append('file', new Blob([PDF_BYTES], { type: 'application/pdf' }), 'arch-spec.pdf');

    const docCreate = await client.json('/api/dashboard/documents', {
      method: 'POST',
      body: docForm,
    });
    assert.equal(docCreate.res.status, 201, `Doc upload failed: ${JSON.stringify(docCreate.data)}`);
    const docId = docCreate.data.document.id;

    const docDownload = await client.request(`/api/dashboard/documents/${docId}`);
    assert.equal(docDownload.status, 200);
    const docText = await docDownload.text();
    assert.ok(docText.startsWith('%PDF-1.4'));

    const docDelete = await client.json(`/api/dashboard/documents/${docId}`, { method: 'DELETE' });
    assert.equal(docDelete.res.status, 200);

    const ticketCreate = await client.json('/api/support', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subject: 'E2E Support Verification',
        category: 'TECHNICAL',
        priority: 'HIGH',
        description: 'Testing support ticket persistence and admin reply flow.',
      }),
    });
    assert.equal(ticketCreate.res.status, 201);
    const createdTicketId = ticketCreate.data.ticket.id;

    const clientTickets = await client.json('/api/support');
    assert.equal(clientTickets.res.status, 200);
    assert.ok(clientTickets.data.tickets.some((t) => t.id === createdTicketId));
    console.log('[E2E] 5/7 Client Portal APIs (overview, profile, docs vault, support) verified.');

    // 6. RBAC Enforcement
    for (const forbiddenPath of ['/api/admin/overview', '/api/admin/users', '/api/leads', '/api/applications']) {
      const r = await client.json(forbiddenPath);
      assert.equal(r.res.status, 403, `Expected CLIENT 403 on ${forbiddenPath}, got ${r.res.status}`);
    }

    const editorOverview = await editor.json('/api/admin/overview');
    assert.equal(editorOverview.res.status, 200);

    const editorBlog = await editor.json('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: `e2e-test-article-${Date.now()}`,
        title: 'E2E Automated Engineering Verification Post',
        excerpt: 'Verifying editor role publishing permissions in Express and MongoDB.',
        content: 'Full-length E2E verification body text ensuring minimum length validation passes smoothly without error.',
        category: 'Architecture',
        tags: ['MERN', 'E2E'],
        isPublished: true,
      }),
    });
    assert.equal(editorBlog.res.status, 201, `Editor blog create failed: ${JSON.stringify(editorBlog.data)}`);
    const editorBlogId = editorBlog.data.post.id;

    const editorUsers = await editor.json('/api/admin/users');
    assert.equal(editorUsers.res.status, 403);
    const editorDelService = await editor.json('/api/services/nonexistent-id', { method: 'DELETE' });
    assert.equal(editorDelService.res.status, 403);
    console.log('[E2E] 6/7 Server-enforced RBAC rules verified across CLIENT and EDITOR.');

    // 7. Admin Console APIs
    const adminOverview = await admin.json('/api/admin/overview');
    assert.equal(adminOverview.res.status, 200);
    assert.ok(adminOverview.data.stats.leadsCount >= 1);

    const adminUsers = await admin.json('/api/admin/users');
    assert.equal(adminUsers.res.status, 200);

    const adminLeads = await admin.json('/api/leads');
    assert.equal(adminLeads.res.status, 200);
    assert.ok(adminLeads.data.leads.some((l) => l.id === createdLeadId));

    const leadPatch = await admin.json(`/api/leads/${createdLeadId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'CONTACTED', notes: 'Reviewed during E2E test' }),
    });
    assert.equal(leadPatch.res.status, 200);

    const adminDemos = await admin.json('/api/demos');
    assert.equal(adminDemos.res.status, 200);

    const adminApps = await admin.json('/api/applications');
    assert.equal(adminApps.res.status, 200);
    assert.ok(adminApps.data.applications.some((a) => a.id === createdAppId));

    const resumeRes = await admin.request(`/api/applications/${createdAppId}/resume`);
    assert.equal(resumeRes.status, 200);
    const resumeText = await resumeRes.text();
    assert.ok(resumeText.startsWith('%PDF-1.4'));

    const replyRes = await admin.json(`/api/support/${createdTicketId}/replies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Admin engineering response confirmed.' }),
    });
    assert.equal(replyRes.res.status, 201);

    const srvCreate = await admin.json('/api/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: 'e2e-temp-service',
        title: 'E2E Temp Engineering Practice',
        category: 'Core Engineering',
        shortDesc: 'Temporary E2E validation practice.',
        fullDesc: 'Detailed E2E validation description verifying Express + Mongoose CRUD.',
        icon: 'Cpu',
        features: ['Automated Checks'],
        deliverables: ['Test Report'],
        isFeatured: false,
        order: 99,
      }),
    });
    assert.equal(srvCreate.res.status, 201);
    const srvId = srvCreate.data.service.id;

    const srvUpdate = await admin.json(`/api/services/${srvId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'E2E Updated Engineering Practice', order: 100 }),
    });
    assert.equal(srvUpdate.res.status, 200);

    const srvDelete = await admin.json(`/api/services/${srvId}`, { method: 'DELETE' });
    assert.equal(srvDelete.res.status, 200);

    const blogDelete = await admin.json(`/api/blogs/${editorBlogId}`, { method: 'DELETE' });
    assert.equal(blogDelete.res.status, 200);

    const editorContentSettings = await editor.json('/api/settings/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ home_badge: 'Verified E2E Studio Badge' }),
    });
    assert.equal(editorContentSettings.res.status, 200);

    const editorAdminSettings = await editor.json('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ announcement_banner: 'Should Fail' }),
    });
    assert.equal(editorAdminSettings.res.status, 403);

    const settingsSave = await admin.json('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        announcement_banner: 'MERN E2E Verified',
        meta_description: 'Adimire Ent verified E2E description',
        footer_copyright: '© 2026 Adimire Ent.',
      }),
    });
    assert.equal(settingsSave.res.status, 200);

    const settingsGet = await admin.json('/api/settings');
    assert.equal(settingsGet.res.status, 200);
    assert.equal(settingsGet.data.settings.announcement_banner, 'MERN E2E Verified');
    assert.equal(settingsGet.data.settings.home_badge, 'Verified E2E Studio Badge');

    // Testimonials CRUD + public reflection
    const testiCreate = await admin.json('/api/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName: 'Test Reviewer',
        authorRole: 'CTO',
        company: 'Pune Cloud Systems',
        quote: 'Reliable architecture and production-grade delivery verified in automated E2E.',
        rating: 5,
        isPublished: true,
        order: 1,
      }),
    });
    assert.equal(testiCreate.res.status, 201, `Testimonial create failed: ${JSON.stringify(testiCreate.data)}`);
    const testiId = testiCreate.data.testimonial.id;

    const publicAfterTesti = await anon.json('/api/public/home');
    assert.equal(publicAfterTesti.res.status, 200);
    assert.ok(publicAfterTesti.data.testimonials.some((t) => t.id === testiId));

    const testiDel = await admin.json(`/api/testimonials/${testiId}`, { method: 'DELETE' });
    assert.equal(testiDel.res.status, 200);

    // Media Library upload (1x1 valid PNG magic bytes) + invalid upload reject + file serve + delete
    const PNG_1X1 = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64'
    );
    const badMediaForm = new FormData();
    badMediaForm.append('title', 'Invalid Text');
    badMediaForm.append('file', new Blob([Buffer.from('not-an-image')], { type: 'image/png' }), 'fake.png');
    const badMediaRes = await admin.json('/api/media', { method: 'POST', body: badMediaForm });
    assert.equal(badMediaRes.res.status, 400);

    const mediaForm = new FormData();
    mediaForm.append('title', 'E2E Verification Logo');
    mediaForm.append('category', 'BRAND');
    mediaForm.append('file', new Blob([PNG_1X1], { type: 'image/png' }), 'e2e-pixel.png');
    const mediaUpload = await admin.json('/api/media', { method: 'POST', body: mediaForm });
    assert.equal(mediaUpload.res.status, 201, `Media upload failed: ${JSON.stringify(mediaUpload.data)}`);
    const mediaId = mediaUpload.data.media.id;

    const mediaFileRes = await anon.request(`/api/media/${mediaId}/file`);
    assert.equal(mediaFileRes.status, 200);
    assert.ok((mediaFileRes.headers.get('content-type') || '').includes('image/png'));

    const mediaDel = await admin.json(`/api/media/${mediaId}`, { method: 'DELETE' });
    assert.equal(mediaDel.res.status, 200);

    // NoSQL operator & XSS sanitization check
    const sanitizedLead = await anon.json('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Sanitized <script>alert(1)</script> Lead',
        email: 'clean@example.com',
        service: 'Web Development',
        message: 'Testing XSS strip & NoSQL $ key removal in Express middleware.',
        $where: 'malicious',
      }),
    });
    assert.equal(sanitizedLead.res.status, 200);
    assert.ok(!sanitizedLead.data.lead.fullName.includes('<script>'));

    console.log('[E2E] 7/7 Admin CMS, testimonials, media, security sanitization, and settings CRUD verified.');
    console.log('[E2E] ALL MERN STACK END-TO-END CHECKS PASSED.');
  } catch (err) {
    console.error('[E2E] FAILURE:', err);
    if (serverLogs.length > 0) {
      console.error('[E2E] Server Logs:\n' + serverLogs.join(''));
    }
    process.exitCode = 1;
  } finally {
    if (serverProc && !serverProc.killed) {
      serverProc.kill('SIGTERM');
    }
    await mongod.stop();
    const storageDir = path.resolve(process.cwd(), 'storage');
    if (fs.existsSync(storageDir)) {
      fs.rmSync(storageDir, { recursive: true, force: true });
    }
  }
}

run();
