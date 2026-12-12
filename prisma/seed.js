const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Adimire Enterprise 2.0 Database Seed ---');

  // 1. Seed RBAC Users (ADMIN, EDITOR, CLIENT)
  const adminHash = await bcrypt.hash('admin123', 12);
  const editorHash = await bcrypt.hash('Editor@2026', 12);
  const clientHash = await bcrypt.hash('Client@2026', 12);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@adimire.com' },
    update: {
      name: 'Adimire Master Admin',
      role: 'ADMIN',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      jobTitle: 'Principal System Administrator',
      company: 'Adimire Ent',
    },
    create: {
      email: 'admin@adimire.com',
      passwordHash: adminHash,
      name: 'Adimire Master Admin',
      role: 'ADMIN',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      jobTitle: 'Principal System Administrator',
      company: 'Adimire Ent',
    },
  });

  await prisma.user.upsert({
    where: { email: 'editor@adimire.com' },
    update: {
      name: 'Adimire Content Editor',
      role: 'EDITOR',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      jobTitle: 'Editorial & Portfolio Manager',
      company: 'Adimire Ent',
    },
    create: {
      email: 'editor@adimire.com',
      passwordHash: editorHash,
      name: 'Adimire Content Editor',
      role: 'EDITOR',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      jobTitle: 'Editorial & Portfolio Manager',
      company: 'Adimire Ent',
    },
  });

  const demoClient = await prisma.user.upsert({
    where: { email: 'client@adimire.com' },
    update: {
      name: 'Demo Client Account',
      role: 'CLIENT',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      company: 'Evaluation Workspace',
      jobTitle: 'Product Stakeholder',
      phone: '+91 9766188988',
    },
    create: {
      email: 'client@adimire.com',
      passwordHash: clientHash,
      name: 'Demo Client Account',
      role: 'CLIENT',
      emailVerified: true,
      emailVerifiedAt: new Date(),
      isActive: true,
      company: 'Evaluation Workspace',
      jobTitle: 'Product Stakeholder',
      phone: '+91 9766188988',
    },
  });

  console.log('Seeded RBAC Users: admin@adimire.com (ADMIN), editor@adimire.com (EDITOR), client@adimire.com (CLIENT)');

  // 2. Clean obsolete service slugs and upsert the 8 canonical Enterprise 2.0 Services
  const canonicalServiceSlugs = [
    'web-development',
    'mobile-app-development',
    'ai-ml',
    'cloud-computing',
    'devops',
    'saas-development',
    'ui-ux-design',
    'custom-software',
  ];

  await prisma.service.deleteMany({
    where: { slug: { notIn: canonicalServiceSlugs } },
  });

  const servicesData = [
    {
      slug: 'web-development',
      title: 'Web Development',
      tagline: 'Fast, resilient web platforms engineered with modern App Router architecture',
      category: 'Core Engineering',
      shortDesc: 'High-speed, SEO-ready web applications, corporate platforms, and headless commerce storefronts engineered on Next.js, TypeScript, and Edge CDN delivery.',
      fullDesc: 'We architect production web platforms designed for clarity, accessibility, and fast loading across desktop and mobile networks. Every route is engineered cleanly with typed APIs, validated inputs, and semantic markup.',
      icon: 'Globe',
      layoutVariant: 'web-split',
      features: JSON.stringify([
        'Next.js App Router Architecture with Server Components',
        'Zod Client & Server Validation',
        'Structured JSON-LD Metadata, Sitemap & Robots.txt',
        'Accessible Semantic HTML with Responsive Fluid Layouts',
      ]),
      deliverables: JSON.stringify([
        'Production Next.js & TypeScript Repository',
        'Relational Database Schema & Seed Scripts',
        'CMS & Inquiry Management Workflows',
        'Vercel / Cloud Deployment Configuration',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Slow Monolithic Themes', desc: 'Heavy bundles hurt search rankings and mobile conversions.' },
        { title: 'Hardcoded Marketing Pages', desc: 'Non-technical editors need safe CMS workflows without editing source code.' },
        { title: 'Unvalidated Lead Pipelines', desc: 'Contact submissions need server validation and reliable persistence.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Server-First Architecture', desc: 'Deliver crisp HTML quickly with Server Components and targeted caching.' },
        { title: 'Strict Type Contracts', desc: 'Validate every form and API payload end to end with TypeScript and Zod.' },
      ]),
      techStack: JSON.stringify(['Next.js 14', 'TypeScript', 'React 18', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Information Architecture', desc: 'Define routes, metadata, and user journeys.' },
        { phase: '02', title: 'UI System & Components', desc: 'Build accessible design tokens and responsive layouts.' },
        { phase: '03', title: 'Backend Integration', desc: 'Wire validated APIs, RBAC, and database models.' },
        { phase: '04', title: 'Optimization & Release', desc: 'Verify Core Web Vitals, SEO, and security headers.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Enterprise Corporate Flagships', desc: 'Multi-page digital headquarters with insights, careers, and client portals.' },
        { title: 'Headless Commerce Storefronts', desc: 'Clean product discovery, cart workflows, and ERP inventory integration.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Can internal editors update site content?', answer: 'Yes, authorized Editors and Admins manage blogs and portfolio entries directly via the dashboard.' },
      ]),
      pricingGuide: 'Scoped by milestone & architecture requirements',
      isFeatured: true,
      order: 1,
    },
    {
      slug: 'mobile-app-development',
      title: 'Mobile App Development',
      tagline: 'Reliable cross-platform iOS & Android applications built for real-world connectivity',
      category: 'Mobile Engineering',
      shortDesc: 'Intuitive iOS and Android mobile experiences built with React Native and Flutter, featuring local persistence, biometric security, and clean API synchronization.',
      fullDesc: 'We engineer cross-platform mobile applications that operate smoothly even under constrained cellular coverage, combining offline-first caching with clean REST APIs.',
      icon: 'Smartphone',
      layoutVariant: 'mobile-showcase',
      features: JSON.stringify([
        'Cross-platform React Native & Flutter architecture',
        'Offline-first SQLite local persistence & sync queues',
        'Secure OS Keychain / Keystore token handling',
        'Push notifications & deep-link routing',
      ]),
      deliverables: JSON.stringify([
        'iOS & Android Application Source Code',
        'Signed Build Configurations & Store Checklists',
        'Unified Backend API Contracts',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Network Drop Failures', desc: 'Field apps must persist unsynced actions safely in low-coverage zones.' },
        { title: 'Dual Codebase Overhead', desc: 'Separate iOS/Android silos double engineering maintenance.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Offline-First Sync Engine', desc: 'Queue actions locally and reconcile seamlessly on reconnect.' },
        { title: 'Shared API Contracts', desc: 'Synchronize mobile and web portals against one database.' },
      ]),
      techStack: JSON.stringify(['React Native', 'Flutter', 'TypeScript', 'SQLite', 'REST / GraphQL', 'Firebase']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Field Journey Mapping', desc: 'Identify connectivity limits and core daily workflows.' },
        { phase: '02', title: 'Prototype & UX Validation', desc: 'Verify thumb-zone ergonomics before engineering.' },
        { phase: '03', title: 'App & API Development', desc: 'Build offline storage, auth flows, and native integrations.' },
        { phase: '04', title: 'Device QA & Publishing', desc: 'Test across screen form factors and release cleanly.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Field Collection & AgriTech Apps', desc: 'Streamlined produce listing and route tracking on rural networks.' },
        { title: 'Hospital & Property Companions', desc: 'Queue alerts, site visit check-ins, and status notifications.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Can mobile and web share one backend?', answer: 'Yes, both clients communicate with the same authenticated API and PostgreSQL database.' },
      ]),
      pricingGuide: 'Scoped by platform complexity & offline requirements',
      isFeatured: true,
      order: 2,
    },
    {
      slug: 'ai-ml',
      title: 'AI & Machine Learning',
      tagline: 'Pragmatic AI workflows, retrieval pipelines, and human-supervised automation',
      category: 'Intelligent Systems',
      shortDesc: 'Production-focused LLM integrations, Retrieval-Augmented Generation (RAG), document extraction, and decision-support workflows with strict privacy boundaries.',
      fullDesc: 'We build grounded RAG pipelines, structured schema extractors, and human-reviewed automation tools that accelerate real business workflows cleanly.',
      icon: 'Cpu',
      layoutVariant: 'ai-pipeline',
      features: JSON.stringify([
        'Citation-grounded Retrieval-Augmented Generation (RAG)',
        'Deterministic Zod / Pydantic JSON output validation',
        'Human-in-the-loop review queues & audit trails',
        'PII redaction & server-only API key isolation',
      ]),
      deliverables: JSON.stringify([
        'Containerized AI Service or API Routes',
        'Vector Indexing & Document Ingestion Pipeline',
        'Evaluation Dataset & Fallback Safeguards',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Manual Document Extraction', desc: 'Staff spend hours transcribing structured fields from PDFs and forms.' },
        { title: 'Ungrounded Hallucinations', desc: 'Generic chat wrappers invent policies without document citations.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Citation Grounding', desc: 'Retrieve verified context chunks before generating responses.' },
        { title: 'Human Approval Gates', desc: 'Keep humans in control of critical operational actions.' },
      ]),
      techStack: JSON.stringify(['Python', 'FastAPI', 'TypeScript', 'pgvector', 'LangChain', 'Docker']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Workflow Audit', desc: 'Target high-leverage bottlenecks.' },
        { phase: '02', title: 'Data Hygiene & Vector Index', desc: 'Prepare sanitized document stores.' },
        { phase: '03', title: 'Benchmark & Guardrails', desc: 'Test edge cases and schema accuracy.' },
        { phase: '04', title: 'Monitored Integration', desc: 'Deploy with quotas and human overrides.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Inquiry Triage Assistance', desc: 'Summarize technical briefs cleanly for engineering review.' },
        { title: 'Structured PDF Extraction', desc: 'Parse structured entities into review queues.' },
      ]),
      faqs: JSON.stringify([
        { question: 'How do you keep company data private?', answer: 'Credentials stay server-side, PII filters run pre-inference, and open-weight self-hosted options remain supported.' },
      ]),
      pricingGuide: 'Scoped by workflow integration & evaluation depth',
      isFeatured: true,
      order: 3,
    },
    {
      slug: 'cloud-computing',
      title: 'Cloud Computing',
      tagline: 'Resilient cloud architectures, managed databases, and right-sized infrastructure',
      category: 'Cloud & Infrastructure',
      shortDesc: 'Scalable cloud architectures across AWS, GCP, Supabase, and Vercel designed for predictable cost, high availability, and encrypted data persistence.',
      fullDesc: 'We design clean cloud topologies isolating public stateless compute from private relational databases, object storage, and encrypted secrets.',
      icon: 'Cloud',
      layoutVariant: 'cloud-topology',
      features: JSON.stringify([
        'Infrastructure as Code with Terraform modules',
        'Managed PostgreSQL pooling & scheduled snapshots',
        'Private object storage with signed downloads',
        'Least-privilege IAM & TLS 1.3 security defaults',
      ]),
      deliverables: JSON.stringify([
        'Architecture Blueprint & IaC Configuration',
        'Database Migration & Backup Verification SOP',
        'Environment Secret Isolation Checklist',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Single-Point-of-Failure Hosting', desc: 'Unreproducible server setups break during traffic surges or upgrades.' },
        { title: 'Escalating Idle Spend', desc: 'Over-sized instances burn monthly budgets unnecessarily.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Stateless + Managed Persistence', desc: 'Pair edge compute with durable cloud databases.' },
        { title: 'Least-Privilege Policies', desc: 'Keep service-role keys strictly inside server runtimes.' },
      ]),
      techStack: JSON.stringify(['AWS', 'Google Cloud', 'Vercel Edge', 'Supabase PostgreSQL', 'Terraform', 'Cloudflare']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Workload Assessment', desc: 'Review traffic, data growth, and compliance boundaries.' },
        { phase: '02', title: 'Topology Design', desc: 'Specify VPC, CDN, storage, and database tiers.' },
        { phase: '03', title: 'Automated Provisioning', desc: 'Apply IaC configurations and verify backups.' },
        { phase: '04', title: 'Security & Handover', desc: 'Audit access keys and document runbooks.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Prototype-to-Postgres Migrations', desc: 'Move early SQLite MVPs cleanly onto pooled PostgreSQL.' },
        { title: 'Protected Document Vaults', desc: 'Authenticated download endpoints for resumes and client files.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Do we keep full ownership of cloud accounts?', answer: 'Yes—everything deploys directly into your company cloud accounts.' },
      ]),
      pricingGuide: 'Scoped by infrastructure complexity & SLA scope',
      isFeatured: true,
      order: 4,
    },
    {
      slug: 'devops',
      title: 'DevOps & Automation',
      tagline: 'Automated CI/CD pipelines, container orchestration, and observable releases',
      category: 'Cloud & Infrastructure',
      shortDesc: 'Streamlined GitHub Actions workflows, Docker containerization, automated test gates, preview deployments, and proactive production monitoring.',
      fullDesc: 'We turn fragile manual deployments into automated, verifiable pipelines with branch previews, type checks, security audits, and instant rollbacks.',
      icon: 'Server',
      layoutVariant: 'devops-matrix',
      features: JSON.stringify([
        'GitHub Actions CI checks (TSC, Lint, Build, Test)',
        'Multi-stage Docker & Kubernetes configurations',
        'Isolated branch preview environments',
        'Structured health telemetry & audit logs',
      ]),
      deliverables: JSON.stringify([
        'CI/CD Workflow Definitions',
        'Containerization & Compose Blueprints',
        'Incident Response & Rollback Checklist',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Manual Server Deployments', desc: 'Hand-running build commands causes downtime and drift.' },
        { title: 'Undetected Regressions', desc: 'Missing automated checks allow broken changes into production.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Automated Gatekeeping', desc: 'Validate builds before merging to protected main branches.' },
        { title: 'Atomic Rollbacks', desc: 'Maintain immutable artifacts for immediate recovery.' },
      ]),
      techStack: JSON.stringify(['GitHub Actions', 'Docker', 'Kubernetes', 'Vercel CI/CD', 'Prometheus', 'Nginx']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Pipeline Audit', desc: 'Spot manual friction in current release flows.' },
        { phase: '02', title: 'CI Test Gates', desc: 'Automate type checks, linting, and production builds.' },
        { phase: '03', title: 'Preview Workflows', desc: 'Enable per-branch testing before merge.' },
        { phase: '04', title: 'Observability Setup', desc: 'Monitor runtime health cleanly.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Next.js GitHub-to-Vercel Flows', desc: 'Clean branching, protected production domains, and automated checks.' },
        { title: 'Dockerized API Stacks', desc: 'Consistent runtime containers across local and cloud hosts.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Do you modify existing production domains during pipeline setup?', answer: 'Never without explicit confirmation—we preserve existing domains and remote Git history.' },
      ]),
      pricingGuide: 'Scoped by repository count & deployment targets',
      isFeatured: false,
      order: 5,
    },
    {
      slug: 'saas-development',
      title: 'SaaS Development',
      tagline: 'Multi-tenant software products built for subscriptions, RBAC, and rapid iteration',
      category: 'Product Engineering',
      shortDesc: 'End-to-end engineering of B2B and vertical SaaS products featuring multi-tenant isolation, role-based access control, billing architecture, and client portals.',
      fullDesc: 'We design multi-tenant software products with disciplined modular monoliths, PostgreSQL Row Level Security, role-based admin/client dashboards, and audit trails.',
      icon: 'Layers',
      layoutVariant: 'saas-multi-tenant',
      features: JSON.stringify([
        'Multi-tenant PostgreSQL Row Level Security (RLS)',
        'Hierarchical RBAC (Admin, Editor, Client)',
        'Audit trail tracking & server validation',
        'Client self-service dashboards & Admin consoles',
      ]),
      deliverables: JSON.stringify([
        'Full-Stack SaaS Codebase & Database Migrations',
        'Authenticated Client Portal & Admin Console',
        'RBAC Policy & Tenant Security Guide',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Tenant Data Exposure', desc: 'Missing row-level checks leak private inquiries between organizations.' },
        { title: 'Premature Microservice Sprawl', desc: 'Over-fragmented backends stall early product velocity.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Modular Monolith Core', desc: 'Deliver ACID data integrity and clear domain module boundaries.' },
        { title: 'Defense-in-Depth RBAC', desc: 'Verify identity and role on middleware, API handlers, and database.' },
      ]),
      techStack: JSON.stringify(['Next.js', 'PostgreSQL', 'Supabase RLS', 'Prisma ORM', 'TypeScript', 'Redis']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Tenant Modeling', desc: 'Architect data isolation and role boundaries.' },
        { phase: '02', title: 'Authentication & Verification', desc: 'Implement signup, reset, and session protection.' },
        { phase: '03', title: 'Workspace Interfaces', desc: 'Build clean admin and client portals.' },
        { phase: '04', title: 'Pilot Launch', desc: 'Deploy and gather real stakeholder feedback.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Real Estate SaaS Accelerators (PropSpace™)', desc: 'Unified builder, broker, and buyer pipelines.' },
        { title: 'Operations & Client Portals (CoreSync™)', desc: 'Centralized inquiries, milestone tracking, and content control.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Can users modify their own permissions?', answer: 'Never. Role updates require server-verified Admin authorization and cannot be escalated from client profiles.' },
      ]),
      pricingGuide: 'Scoped by MVP / multi-tenant module roadmap',
      isFeatured: true,
      order: 6,
    },
    {
      slug: 'ui-ux-design',
      title: 'UI/UX Design',
      tagline: 'Editorial interfaces, clear information hierarchy, and disciplined design systems',
      category: 'Design & Experience',
      shortDesc: 'Human-centered product design, interactive Figma prototypes, responsive design tokens, and subtle motion choreography inspired by international engineering standards.',
      fullDesc: 'We craft light-first editorial interfaces pairing crisp whitespace, deep navy authority, electric-blue accents, and accessible component systems that engineers can implement accurately.',
      icon: 'Palette',
      layoutVariant: 'ux-craft',
      features: JSON.stringify([
        'Tokenized Figma & Tailwind CSS design systems',
        'Crisp light interfaces with subtle glass accents',
        'WCAG-conscious contrast & keyboard navigation',
        'Selective 3D WebGL with reduced-motion fallbacks',
      ]),
      deliverables: JSON.stringify([
        'Figma Component Kit & Interactive Prototypes',
        'Synchronized Tailwind Design Tokens',
        'Accessibility & Responsive Layout Spec',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Visual Clutter', desc: 'Unstructured cards and heavy gradients obscure key actions.' },
        { title: 'Design-Code Mismatch', desc: 'Ad-hoc styling drifts away from system standards.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Hierarchy Through Whitespace', desc: 'Let typography and clear structure guide user focus.' },
        { title: 'Systematized Tokens', desc: 'Keep colors, shadows, and radii uniform across every route.' },
      ]),
      techStack: JSON.stringify(['Figma', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'React Three Fiber', 'WCAG AA']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Journey Audit', desc: 'Streamline navigation and reduce form friction.' },
        { phase: '02', title: 'Wireframes & Grids', desc: 'Structure desktop and mobile layouts cleanly.' },
        { phase: '03', title: 'Visual Tokens & 3D Craft', desc: 'Apply palette, typography, and micro-interactions.' },
        { phase: '04', title: 'Production Polish', desc: 'Verify design fidelity directly in code.' },
      ]),
      useCases: JSON.stringify([
        { title: 'International B2B Portals', desc: 'High-trust interfaces inspired by Apple, Stripe, Linear, and Vercel quality.' },
        { title: 'Complex Admin & Client Workspaces', desc: 'Scannable tables and uncluttered editing forms.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Do 3D visuals slow down mobile phones?', answer: 'No—mobile and reduced-motion devices receive clean static architectural graphics automatically.' },
      ]),
      pricingGuide: 'Scoped by screen count & design system depth',
      isFeatured: true,
      order: 7,
    },
    {
      slug: 'custom-software',
      title: 'Custom Software',
      tagline: 'Tailored internal systems, workflow automation, and full-ownership architectures',
      category: 'Core Engineering',
      shortDesc: 'Bespoke web, API, and operational software built specifically around your organization’s domain rules, legacy integrations, and data security needs.',
      fullDesc: 'We replace fragmented spreadsheets and inflexible tools with clean, full-ownership software tailored specifically to your workflows, permissions, and audit requirements.',
      icon: 'Code2',
      layoutVariant: 'custom-blueprint',
      features: JSON.stringify([
        'Domain-driven relational schemas & typed APIs',
        'Granular Admin / Editor / Client authorization',
        'Validated file handling & activity audit logs',
        'Zero proprietary runtime lock-in',
      ]),
      deliverables: JSON.stringify([
        'Client-Owned TypeScript & SQL Repository',
        'Entity Relationship Diagram & API Docs',
        'Operational Handover & Admin Training Guide',
      ]),
      businessProblems: JSON.stringify([
        { title: 'Spreadsheet Version Chaos', desc: 'Teams lose visibility when key records circulate offline.' },
        { title: 'Ill-Fitting Off-the-Shelf Tools', desc: 'Generic software forces awkward workarounds on specialized teams.' },
      ]),
      approachSteps: JSON.stringify([
        { title: 'Domain Alignment First', desc: 'Model entities cleanly around how your team actually works.' },
        { title: 'Maintainable Standards', desc: 'Write clean modular TypeScript and documented SQL schemas.' },
      ]),
      techStack: JSON.stringify(['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Docker']),
      processSteps: JSON.stringify([
        { phase: '01', title: 'Specification Workshop', desc: 'Clarify roles, edge cases, and integration boundaries.' },
        { phase: '02', title: 'Architecture & Schema', desc: 'Lock relational models and API validation contracts.' },
        { phase: '03', title: 'Sprint Delivery', desc: 'Ship reviewed milestones continuously.' },
        { phase: '04', title: 'Handover', desc: 'Transfer repository ownership and documentation.' },
      ]),
      useCases: JSON.stringify([
        { title: 'Internal Approvals & Ops Portals', desc: 'Unified dashboards replacing disparate spreadsheets.' },
        { title: 'Customer Inquiry & Milestone Portals', desc: 'Authenticated portals connecting clients directly with project updates.' },
      ]),
      faqs: JSON.stringify([
        { question: 'How do clients track progress?', answer: 'Through milestone updates visible inside the Client Dashboard and regular staging previews.' },
      ]),
      pricingGuide: 'Scoped after technical discovery workshop',
      isFeatured: true,
      order: 8,
    },
  ];

  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`Seeded ${servicesData.length} canonical services.`);

  // 3. Seed Proprietary Solution Prototypes (Zero Fabricated Metrics)
  const productsData = [
    {
      slug: 'real-estate-management',
      name: 'Adimire PropSpace™',
      tagline: 'Real Estate Listings, Inquiry CRM & Project Pipeline Prototype',
      category: 'PropTech Prototype',
      overview: 'An internal real estate operating system prototype designed for property developers and brokerage teams, unifying searchable unit catalogs, multi-role agent access, and milestone tracking.',
      features: JSON.stringify([
        { title: 'Interactive Floorplan Explorer', desc: 'Browse tower layouts, unit specs, and inquiry availability in a spatial browser view.', icon: 'Layers' },
        { title: 'Agent & Inquiry CRM Pipeline', desc: 'Structured lead assignment, follow-up timelines, and site-visit tracking.', icon: 'Users' },
        { title: 'Builder Milestone Tracking', desc: 'Digital demand documentation and installment schedule templates.', icon: 'CreditCard' },
        { title: 'Document Compliance Vault', desc: 'Centralized storage for allotment drafts and verification records.', icon: 'FileCheck' },
      ]),
      techStack: JSON.stringify(['Next.js', 'PostgreSQL', 'Three.js', 'Prisma', 'Tailwind CSS']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Internal Prototype' },
        { label: 'Architecture', value: 'Multi-Role RBAC' },
        { label: 'Interface', value: '3D + Responsive Web' },
        { label: 'Deployment', value: 'Cloud / Custom' },
      ]),
      status: 'PROTOTYPE',
      priority: 1,
      isFeatured: true,
      demoUrl: '/demo?product=real-estate-management',
    },
    {
      slug: 'farmer-connect-platform',
      name: 'Adimire KisanSetu™',
      tagline: 'Agricultural Produce Marketplace & Logistics Concept',
      category: 'AgriTech Prototype',
      overview: 'A mobile-ready marketplace prototype engineered to connect agricultural producers directly with bulk buyers, incorporating transparent price boards and scheduled collection logistics.',
      features: JSON.stringify([
        { title: 'Farmgate Lot Publishing', desc: 'Simple produce lot entry with quantity, harvest timing, and quality notes.', icon: 'ShoppingBag' },
        { title: 'Regional Price Board', desc: 'Structured commodity price feed design for clearer buyer-seller discovery.', icon: 'TrendingUp' },
        { title: 'Escrow Workflow Concept', desc: 'Milestone-based settlement blueprint before cargo dispatch.', icon: 'ShieldCheck' },
        { title: 'Logistics Coordination', desc: 'Shared haulage scheduling and cold-storage hub matching.', icon: 'Truck' },
      ]),
      techStack: JSON.stringify(['React Native', 'Next.js', 'PostgreSQL', 'Node.js']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Internal Prototype' },
        { label: 'Network Mode', value: 'Offline-Resilient' },
        { label: 'Localization', value: 'Multilingual Ready' },
        { label: 'Customization', value: 'Open API' },
      ]),
      status: 'PROTOTYPE',
      priority: 1,
      isFeatured: true,
      demoUrl: '/demo?product=farmer-connect-platform',
    },
    {
      slug: 'hospital-management-system',
      name: 'Adimire MedPulse™',
      tagline: 'Clinical Records, OPD Queue & Ward Workflow System Concept',
      category: 'HealthTech Concept',
      overview: 'A role-segmented hospital and clinic software architecture unifying outpatient scheduling, longitudinal electronic records, pharmacy inventory workflows, and audit trails.',
      features: JSON.stringify([
        { title: 'Electronic Health Record Schema', desc: 'Structured visit history, prescriptions, lab notes, and allergy flags.', icon: 'Activity' },
        { title: 'OPD Scheduling & Queue Display', desc: 'Appointment token generation and doctor roster coordination.', icon: 'Calendar' },
        { title: 'Ward & Bed Availability View', desc: 'Real-time occupancy overview with nursing handover notes.', icon: 'Bed' },
        { title: 'Pharmacy Stock & Billing Workflow', desc: 'Batch expiry tracking synchronized cleanly with consultation orders.', icon: 'Package' },
      ]),
      techStack: JSON.stringify(['Next.js', 'TypeScript', 'PostgreSQL', 'RBAC', 'Docker']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Concept Platform' },
        { label: 'Standards Focus', value: 'HL7 / ABDM Ready' },
        { label: 'Access Control', value: 'Strict RBAC + Audit' },
        { label: 'Hosting', value: 'On-Prem or VPC' },
      ]),
      status: 'IN_DEVELOPMENT',
      priority: 2,
      isFeatured: true,
      demoUrl: '/demo?product=hospital-management-system',
    },
    {
      slug: 'commercial-ecommerce',
      name: 'Adimire CommerceCraft™',
      tagline: 'Headless Storefront & Multi-Vendor Reference Architecture',
      category: 'Commerce Architecture',
      overview: 'A fast headless digital storefront architecture featuring filtered catalog search, multi-warehouse stock synchronization, and structured checkout validation.',
      features: JSON.stringify([
        { title: 'Sub-Second Product Discovery', desc: 'Server-rendered catalog filters optimized for search and mobile.', icon: 'ShoppingBag' },
        { title: 'Inventory & Variant Engine', desc: 'Track SKUs, stock reservations, and vendor dispatch queues.', icon: 'Boxes' },
        { title: 'Flexible Payment Integrations', desc: 'Modular gateway adapters for Razorpay, Stripe, and UPI flows.', icon: 'CreditCard' },
        { title: 'Editorial Storefront CMS', desc: 'Publish seasonal collections and lookbooks directly from the console.', icon: 'Sparkles' },
      ]),
      techStack: JSON.stringify(['Next.js App Router', 'PostgreSQL', 'Tailwind CSS', 'Zod']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Reference Build' },
        { label: 'Rendering', value: 'SSR + Edge Cache' },
        { label: 'Extensibility', value: 'Modular Adapters' },
        { label: 'SEO', value: 'Structured Schema' },
      ]),
      status: 'ACTIVE',
      priority: 2,
      isFeatured: true,
      demoUrl: '/demo?product=commercial-ecommerce',
    },
    {
      slug: 'restaurant-billing-pos',
      name: 'Adimire DineFlow™',
      tagline: 'Hospitality Table QR & Kitchen Ticket Workflow Prototype',
      category: 'Hospitality Concept',
      overview: 'A modular restaurant POS and Kitchen Display workflow prototype supporting table QR browsing, live ticket routing, and recipe inventory tracking.',
      features: JSON.stringify([
        { title: 'Touch POS & Split Checks', desc: 'Fast order entry with offline queue resilience during network drops.', icon: 'Zap' },
        { title: 'QR Table Menu Flow', desc: 'Browser-based menu customization routing straight to kitchen stations.', icon: 'QrCode' },
        { title: 'Kitchen Display Routing', desc: 'Station-separated preparation boards for kitchen and beverage bars.', icon: 'Utensils' },
        { title: 'Ingredient Stock Deduction', desc: 'Map menu recipes directly to raw inventory items.', icon: 'PieChart' },
      ]),
      techStack: JSON.stringify(['React', 'Node.js', 'WebSockets', 'SQLite / Postgres']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Internal Prototype' },
        { label: 'Sync Layer', value: 'WebSockets' },
        { label: 'Resilience', value: 'Offline Queue' },
        { label: 'Footprint', value: 'Browser / Tablet' },
      ]),
      status: 'PROTOTYPE',
      priority: 3,
      isFeatured: false,
      demoUrl: '/demo?product=restaurant-billing-pos',
    },
    {
      slug: 'crm-erp-solutions',
      name: 'Adimire CoreSync™',
      tagline: 'Modular Internal Operations, CRM & Milestone Portal',
      category: 'Enterprise Suite',
      overview: 'The modular operational core powering Adimire’s internal admin workflows—combining inquiry pipelines, client portal milestones, role permissions, and security audit logs.',
      features: JSON.stringify([
        { title: 'Inquiry & Pipeline Console', desc: 'Filter, assign, note, and update client inquiry lifecycles.', icon: 'BarChart3' },
        { title: 'RBAC & User Provisioning', desc: 'Strictly separated Admin, Editor, and Client permission scopes.', icon: 'ShieldCheck' },
        { title: 'Client Milestone Transparency', desc: 'Publish real-time project updates visible inside client dashboards.', icon: 'LayoutDashboard' },
        { title: 'Comprehensive Audit Trail', desc: 'Track authentication events, role changes, and record updates.', icon: 'FileCheck' },
      ]),
      techStack: JSON.stringify(['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Zod']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Active Core' },
        { label: 'Authorization', value: '3-Tier RBAC + RLS' },
        { label: 'Compliance', value: 'Audit Logged' },
        { label: 'Customization', value: 'Domain Modular' },
      ]),
      status: 'ACTIVE',
      priority: 2,
      isFeatured: true,
      demoUrl: '/demo?product=crm-erp-solutions',
    },
    {
      slug: 'society-management-software',
      name: 'Adimire ResidentOS™',
      tagline: 'Residential Community Portal & Facility Workflow Prototype',
      category: 'PropTech Concept',
      overview: 'A community portal architecture organizing visitor check-ins, recurring maintenance invoice schedules, amenity reservations, and resident maintenance tickets.',
      features: JSON.stringify([
        { title: 'Digital Visitor Check-In', desc: 'Structured gate authorization and resident notification workflow.', icon: 'ShieldCheck' },
        { title: 'Maintenance Billing Engine', desc: 'Automated monthly dues calculation and payment receipt history.', icon: 'Receipt' },
        { title: 'Facility Slot Booking', desc: 'Calendar reservation system for shared community spaces.', icon: 'Key' },
        { title: 'Ticket & Noticeboard Portal', desc: 'Track repair requests and committee announcements transparently.', icon: 'Wrench' },
      ]),
      techStack: JSON.stringify(['Next.js', 'React Native', 'PostgreSQL', 'RBAC']),
      metrics: JSON.stringify([
        { label: 'Maturity', value: 'Concept Blueprint' },
        { label: 'Multi-Role', value: 'Committee / Resident' },
        { label: 'Portals', value: 'Web + Mobile' },
        { label: 'Architecture', value: 'Tenant Scoped' },
      ]),
      status: 'PROTOTYPE',
      priority: 3,
      isFeatured: false,
      demoUrl: '/demo?product=society-management-software',
    },
  ];

  for (const p of productsData) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`Seeded ${productsData.length} solution prototypes.`);

  // 4. Seed Industries (Honest operational challenges & architectures — zero fake metrics)
  const industriesData = [
    {
      slug: 'real-estate',
      name: 'Real Estate & Infrastructure',
      icon: 'Building2',
      headline: 'Spatial Listings, Broker CRM & Construction Milestone Portals',
      description: 'Digital architecture tailored for property developers and brokerages—unifying floorplan visualization, lead follow-ups, and structured buyer communication.',
      challenges: JSON.stringify([
        'Fragmented inquiries split across listing portals and spreadsheets',
        'Manual payment schedule tracking across construction phases',
        'Outdated brochure PDFs that fail remote buyers',
      ]),
      solutions: JSON.stringify([
        'Centralized multi-source lead capture with structured status pipelines',
        'Interactive web unit explorers with 3D spatial layouts',
        'Dedicated buyer portals for milestone schedules and documents',
      ]),
      keyBenefits: JSON.stringify([
        'Clean single source of truth for unit availability',
        'Faster remote buyer walkthroughs via interactive web views',
        'Audit-logged document and inquiry history',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'PropSpace™' },
        { label: 'Focus', value: '3D + Broker CRM' },
      ]),
      order: 1,
    },
    {
      slug: 'agriculture',
      name: 'Agriculture & Agri-Business',
      icon: 'Sprout',
      headline: 'Accessible Producer Platforms & Supply Chain Coordination',
      description: 'Offline-resilient mobile and web software bridging agricultural producers, collection hubs, and institutional procurement teams.',
      challenges: JSON.stringify([
        'Unreliable cellular bandwidth in rural agricultural zones',
        'Fragmented coordination between harvest lots and transport',
        'Complex interfaces unsuitable for field conditions',
      ]),
      solutions: JSON.stringify([
        'Offline-queued mobile apps with clean regional UI patterns',
        'Transparent lot listing and scheduled haulage aggregation',
        'Structured settlement status tracking from pickup to payout',
      ]),
      keyBenefits: JSON.stringify([
        'Usable workflows even during intermittent connectivity',
        'Clearer procurement coordination across collection hubs',
        'Accessible multilingual-ready UI foundations',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'KisanSetu™' },
        { label: 'Focus', value: 'Offline Mobile' },
      ]),
      order: 2,
    },
    {
      slug: 'healthcare',
      name: 'Healthcare & Life Sciences',
      icon: 'HeartPulse',
      headline: 'Role-Secured Clinical Portals & Scheduling Workflows',
      description: 'Structured clinical web systems emphasizing strict role-based authorization, audit logging, outpatient queuing, and interoperable data models.',
      challenges: JSON.stringify([
        'Disconnected appointment desks, diagnostics, and pharmacy systems',
        'High outpatient waiting room congestion without live queue visibility',
        'Strict confidentiality requirements around clinical records',
      ]),
      solutions: JSON.stringify([
        'Role-scoped Electronic Health Record schemas with audit logs',
        'Digital OPD check-in tokens and appointment rosters',
        'Unified ward occupancy and pharmacy inventory modules',
      ]),
      keyBenefits: JSON.stringify([
        'Granular clinician, pharmacist, and admin permission isolation',
        'Consistent longitudinal patient record layout',
        'Traceable access audit events across modules',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'MedPulse™' },
        { label: 'Focus', value: 'RBAC + EHR' },
      ]),
      order: 3,
    },
    {
      slug: 'retail',
      name: 'Retail & Headless Commerce',
      icon: 'ShoppingBag',
      headline: 'High-Speed Digital Storefronts & Multi-Warehouse Inventory',
      description: 'Modern Next.js storefronts and inventory synchronization services built for fast mobile browsing and clean checkout flows.',
      challenges: JSON.stringify([
        'Sluggish storefront templates driving mobile cart abandonment',
        'Inventory mismatches between physical branches and online stores',
        'Rigid monolithic checkout customization limits',
      ]),
      solutions: JSON.stringify([
        'Server-rendered headless catalogs with fast filter URLs',
        'Real-time inventory ledger synchronization across branches',
        'Flexible payment and logistics webhook pipelines',
      ]),
      keyBenefits: JSON.stringify([
        'Instant catalog navigation across mobile connections',
        'Unified stock accuracy between store and web',
        'Modular checkout adapters with zero platform lock-in',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'CommerceCraft™' },
        { label: 'Focus', value: 'Headless Web' },
      ]),
      order: 4,
    },
    {
      slug: 'hospitality',
      name: 'Hospitality & Food Service',
      icon: 'Utensils',
      headline: 'Cloud POS Workflows, QR Ordering & Kitchen Dispatch',
      description: 'Fast browser and tablet systems unifying front-of-house ordering, table QR menus, kitchen display routing, and recipe inventory.',
      challenges: JSON.stringify([
        'Peak-hour ordering bottlenecks between tables and kitchen',
        'Connectivity hiccups disrupting counter billing',
        'Manual ingredient stock reconciliation after service hours',
      ]),
      solutions: JSON.stringify([
        'Low-latency POS views paired with offline transaction queues',
        'Browser-native table QR ordering flowing into KDS boards',
        'Automated ingredient deduction linked to menu recipes',
      ]),
      keyBenefits: JSON.stringify([
        'Smoother communication between dining floor and kitchen',
        'Resilient counter billing during brief Wi-Fi drops',
        'Clearer raw material visibility for outlet managers',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'DineFlow™' },
        { label: 'Focus', value: 'WebSockets POS' },
      ]),
      order: 5,
    },
    {
      slug: 'education',
      name: 'Education & EdTech',
      icon: 'GraduationCap',
      headline: 'Interactive Learning Platforms & Institute Portals',
      description: 'Clean web portals supporting structured course delivery, assessment tracking, fee administration, and student-faculty workspaces.',
      challenges: JSON.stringify([
        'Dated LMS interfaces with poor mobile usability',
        'Fragmented attendance, fee receipts, and exam schedules',
        'Manual report compilation for administrative staff',
      ]),
      solutions: JSON.stringify([
        'Modular curriculum, quiz, and assignment portals in Next.js',
        'Role-separated student, faculty, and registrar dashboards',
        'Structured receipt history and exportable academic records',
      ]),
      keyBenefits: JSON.stringify([
        'Accessible study workspaces on desktop and mobile phones',
        'Centralized student records and administrative approvals',
        'Maintainable open-standard web architecture',
      ]),
      stats: JSON.stringify([
        { label: 'Focus', value: 'LMS + Admin OS' },
        { label: 'Delivery', value: 'Custom Web' },
      ]),
      order: 6,
    },
    {
      slug: 'finance',
      name: 'Finance & Enterprise Ops',
      icon: 'Landmark',
      headline: 'Security-First Portals, Audit Trails & Document Workflows',
      description: 'Role-protected operational portals, encrypted document handling, approval pipelines, and transparent customer dashboards.',
      challenges: JSON.stringify([
        'Sensitive onboarding documents exchanged over insecure email threads',
        'Weak authorization checks risking cross-client data access',
        'Lack of clear audit trails for compliance reviews',
      ]),
      solutions: JSON.stringify([
        'Server-enforced RBAC with Row Level Security policies',
        'Validated file handling with authenticated download routes',
        'Comprehensive immutable audit logs for sensitive state changes',
      ]),
      keyBenefits: JSON.stringify([
        'Strict client-by-client data isolation on server and database',
        'Clear milestone & inquiry status tracking for clients',
        'Reproducible TypeScript validation across every form',
      ]),
      stats: JSON.stringify([
        { label: 'Accelerator', value: 'CoreSync™' },
        { label: 'Focus', value: 'Zero-Trust RBAC' },
      ]),
      order: 7,
    },
  ];

  for (const ind of industriesData) {
    await prisma.industry.upsert({
      where: { slug: ind.slug },
      update: ind,
      create: ind,
    });
  }
  console.log(`Seeded ${industriesData.length} industry blueprints.`);

  // 5. Audited Portfolio Projects (Clearly labeled Internal Prototypes / Concept Platforms / Reference Architectures — ZERO fake external clients or fabricated revenue/metrics)
  const canonicalProjectSlugs = [
    'propspace-real-estate-platform',
    'kisansetu-agritech-platform',
    'medpulse-clinical-os',
    'commercecraft-headless-storefront',
    'coresync-enterprise-erp',
    'cloudops-observability-blueprint',
  ];

  await prisma.project.deleteMany({
    where: { slug: { notIn: canonicalProjectSlugs } },
  });

  const projectsData = [
    {
      slug: 'propspace-real-estate-platform',
      title: 'PropSpace™ — Spatial Real Estate & CRM Prototype',
      clientName: 'Adimire Ent — Internal Prototype',
      projectType: 'INTERNAL_PROTOTYPE',
      status: 'PROTOTYPE',
      category: 'SaaS Development & 3D WebGL',
      industry: 'Real Estate',
      description: 'An internal PropTech prototype built at Adimire Ent demonstrating interactive 3D architectural exploration, unit catalog filtering, and multi-role agent inquiry workflows.',
      challenge: 'Real estate developers often rely on static PDFs and disconnected spreadsheets, making unit availability unclear for distributed sales teams and remote buyers.',
      solution: 'Engineered a full-stack Next.js and Three.js prototype connecting interactive tower/floorplan previews directly to a role-scoped PostgreSQL inquiry CRM.',
      results: JSON.stringify([
        'Demonstrates multi-role separation (Developer Admin, Broker, Prospective Buyer)',
        'Integrates WebGL spatial preview panels with lightweight mobile fallbacks',
        'Validated lead routing and unit reservation state machine in Prisma',
      ]),
      techStack: JSON.stringify(['Next.js', 'Three.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS']),
      screenshots: JSON.stringify(['/images/modern-architecture.webp', '/images/enterprise-partnership.webp']),
      liveUrl: '/solutions',
      isFeatured: true,
      order: 1,
    },
    {
      slug: 'kisansetu-agritech-platform',
      title: 'KisanSetu™ — Direct Agri-Supply Marketplace Prototype',
      clientName: 'Adimire Ent — Internal Prototype',
      projectType: 'INTERNAL_PROTOTYPE',
      status: 'PROTOTYPE',
      category: 'Mobile & Marketplace Architecture',
      industry: 'Agriculture',
      description: 'An internal AgriTech reference build modeling simplified produce lot publishing, regional price boards, and transport hub coordination tailored for low-bandwidth environments.',
      challenge: 'Standard urban e-commerce flows assume fast fiber connections and complex multi-step forms that break down in rural field operations.',
      solution: 'Designed a streamlined listing model backed by offline-friendly validation schemas, clear price indexing tables, and escrow state milestones.',
      results: JSON.stringify([
        'Compact data payloads engineered for intermittent cellular networks',
        'Clean workflow separating farmer listings, logistics scheduling, and bulk buyers',
        'Verified relational tracking of lot grades and pickup schedules',
      ]),
      techStack: JSON.stringify(['React Native', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS']),
      screenshots: JSON.stringify(['/images/logistics-industry.webp']),
      liveUrl: '/solutions',
      isFeatured: true,
      order: 2,
    },
    {
      slug: 'medpulse-clinical-os',
      title: 'MedPulse™ — Role-Secured Clinical Portal Concept',
      clientName: 'Adimire Ent — Concept Platform',
      projectType: 'CONCEPT_PLATFORM',
      status: 'IN_DEVELOPMENT',
      category: 'Healthcare & Security Architecture',
      industry: 'Healthcare',
      description: 'A security-focused healthcare administration concept modeling outpatient queue rosters, longitudinal clinical encounter logs, and strict role-based data boundaries.',
      challenge: 'Clinical software demands strict separation between receptionists, physicians, pharmacists, and administrators while keeping daily intake workflows fast.',
      solution: 'Structured a relational clinical schema paired with server-side RBAC enforcement, audit logging on sensitive reads/writes, and clear UI hierarchy.',
      results: JSON.stringify([
        'Models strict least-privilege RBAC across clinical and admin personas',
        'Includes immutable audit trail logging on record updates',
        'Clean OPD roster and medication stock synchronization schema',
      ]),
      techStack: JSON.stringify(['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase RLS', 'Prisma']),
      screenshots: JSON.stringify(['/images/collaboration-meeting.webp']),
      liveUrl: '/solutions',
      isFeatured: true,
      order: 3,
    },
    {
      slug: 'commercecraft-headless-storefront',
      title: 'CommerceCraft™ — Headless Storefront Architecture',
      clientName: 'Adimire Ent — Reference Architecture',
      projectType: 'REFERENCE_ARCHITECTURE',
      status: 'LIVE_DEMO',
      category: 'Web Development & UI/UX Design',
      industry: 'Retail',
      description: 'A reference headless commerce implementation built to showcase sub-second Next.js Server Component catalog rendering, clean variant filtering, and payment adapter hooks.',
      challenge: 'Over-engineered monolithic e-commerce themes ship bloated JavaScript payloads and struggle to maintain crisp visual layouts across devices.',
      solution: 'Constructed an App Router storefront pairing Server Components with typed Zod cart validation, semantic SEO metadata, and edge-ready caching headers.',
      results: JSON.stringify([
        'Server-rendered catalog filters with clean URL query state',
        'Accessible responsive UI components designed on Figma tokens',
        'Modular checkout interface decoupled from specific payment vendors',
      ]),
      techStack: JSON.stringify(['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Zod', 'PostgreSQL']),
      screenshots: JSON.stringify(['/images/showcase-feature.webp']),
      liveUrl: '/products/commercial-ecommerce',
      isFeatured: true,
      order: 4,
    },
    {
      slug: 'coresync-enterprise-erp',
      title: 'CoreSync™ — Unified Operations & RBAC Portal',
      clientName: 'Adimire Ent — Internal Platform',
      projectType: 'INTERNAL_PROTOTYPE',
      status: 'LIVE_DEMO',
      category: 'SaaS & Custom Software',
      industry: 'Enterprise',
      description: 'The live operations portal powering Adimire’s web platform—demonstrating authenticated Client Dashboards, Admin/Editor RBAC consoles, inquiry pipelines, and audit logs.',
      challenge: 'Organizations need one secure workspace where external clients track inquiries and milestones while internal admins manage content, careers, and permissions safely.',
      solution: 'Implemented JWT + Supabase-ready RBAC middleware, PostgreSQL/Prisma models, Zod schema validation, and separate Client (`/dashboard`) and Admin (`/admin`) consoles.',
      results: JSON.stringify([
        'Enforces 3-tier role permissions (ADMIN, EDITOR, CLIENT) on the server',
        'Connects public inquiry and career forms directly to admin triage views',
        'Provides live database-backed client milestone updates',
      ]),
      techStack: JSON.stringify(['Next.js 14', 'Prisma ORM', 'Jose JWT', 'Bcrypt', 'Zod', 'Tailwind CSS']),
      screenshots: JSON.stringify(['/images/enterprise-partnership.webp', '/images/team-engineering.webp']),
      liveUrl: '/login',
      isFeatured: false,
      order: 5,
    },
    {
      slug: 'cloudops-observability-blueprint',
      title: 'CloudOps — Reproducible CI/CD & Cloud Blueprint',
      clientName: 'Adimire Ent — Reference Architecture',
      projectType: 'REFERENCE_ARCHITECTURE',
      status: 'PROTOTYPE',
      category: 'Cloud Computing & DevOps',
      industry: 'Technology',
      description: 'A standardized deployment and database portability architecture enabling clean transitions between zero-cost Vercel/SQLite prototypes and production Supabase PostgreSQL clusters.',
      challenge: 'Early-stage engineering teams frequently waste weeks migrating local prototypes onto cloud infrastructure with proper RLS security and automated checks.',
      solution: 'Engineered dual Prisma + Supabase PostgreSQL SQL migrations with Row Level Security, hardened Next.js security headers, and automated verification checks.',
      results: JSON.stringify([
        'Includes full 9-table Supabase PostgreSQL DDL and RLS policy scripts',
        'Supports zero-cost local/Vercel deployment alongside enterprise Postgres scale-up',
        'Enforces server-only service-role secret boundaries',
      ]),
      techStack: JSON.stringify(['Supabase', 'PostgreSQL', 'Vercel', 'Prisma', 'GitHub Actions', 'Docker']),
      screenshots: JSON.stringify(['/images/cloud-technology.webp']),
      liveUrl: '/technology',
      isFeatured: false,
      order: 6,
    },
  ];

  for (const pr of projectsData) {
    await prisma.project.upsert({
      where: { slug: pr.slug },
      update: pr,
      create: pr,
    });
  }
  console.log(`Seeded ${projectsData.length} audited portfolio entries.`);

  // 6. Seed Insights / Blog Posts (Authored honestly by Adimire Engineering Team)
  const blogsData = [
    {
      slug: 'architecting-modular-monoliths-for-fast-growing-platforms',
      title: 'Why the Modular Monolith Beats Microservices for Emerging Software Platforms',
      excerpt: 'A pragmatic architectural analysis of why clean TypeScript modules and shared ACID schemas accelerate delivery while lowering operational complexity.',
      content: `Over-splitting a young software product into dozens of microservices often slows down small engineering teams with distributed debugging, network latency, and duplicated configuration.

At Adimire Ent, we advocate **The Modular Monolith First**.

### Key Architectural Principles
1. **Strict Domain Boundaries**: Authentication, Inquiries, Content CMS, and Careers expose clear TypeScript service interfaces rather than tangled cross-module imports.
2. **ACID Transactional Integrity**: Related updates—such as creating a user inquiry alongside an audit log entry—execute atomically within one database engine.
3. **Clean Extraction Later**: When a compute-heavy workload (such as document OCR or ML inference) genuinely demands independent scaling, clean module boundaries make extracting it straightforward.`,
      coverImage: '/images/cloud-technology.webp',
      author: 'Adimire Engineering Team',
      readTime: '6 min read',
      tags: JSON.stringify(['Architecture', 'TypeScript', 'Prisma', 'PostgreSQL']),
      category: 'Engineering',
      isPublished: true,
      publishedAt: new Date(),
    },
    {
      slug: 'spatial-ui-and-performance-restraint-on-the-modern-web',
      title: '3D WebGL with Discipline: Balancing Visual Craft and Core Web Vitals',
      excerpt: 'How to pair selective React Three Fiber scenes with strict DPR limits, lazy mounting, and reduced-motion fallbacks so premium design never hurts mobile speed.',
      content: `Interactive WebGL elevates enterprise storytelling when used selectively to illustrate software topology, cloud layers, and data flow. However, unbounded 3D loops can drain laptop batteries and block mobile page interaction.

### Our WebGL Engineering Checklist
- **Capability Detection**: Automatically detect \`prefers-reduced-motion\`, smaller mobile viewports, and missing WebGL contexts to serve lightweight SVG/editorial fallbacks.
- **Lazy Hydration**: Load Three.js bundles asynchronously with \`next/dynamic({ ssr: false })\` and render frames only when the canvas enters the viewport.
- **Clamped Pixel Ratios**: Cap device pixel ratio at \`[1, 1.5]\` to keep frames smooth across Retina displays without unnecessary GPU fill-rate load.`,
      coverImage: '/images/modern-architecture.webp',
      author: 'Adimire Engineering Team',
      readTime: '5 min read',
      tags: JSON.stringify(['Three.js', 'WebGL', 'Performance', 'UI/UX']),
      category: 'Design & UX',
      isPublished: true,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      slug: 'server-enforced-rbac-and-row-level-security-in-nextjs',
      title: 'Defense in Depth: Implementing Server-Enforced RBAC and Row Level Security',
      excerpt: 'Why hiding buttons in React is never authorization—and how edge middleware, server route checks, and PostgreSQL RLS protect multi-role applications.',
      content: `Checking \`user.role === 'ADMIN'\` solely inside a frontend component only hides a button; anyone inspecting network traffic can still invoke unprotected API endpoints directly.

### Three Mandatory Authorization Layers
1. **Edge Route Guards**: Next.js middleware inspects verified JWT session claims before rendering protected \`/admin\` or \`/dashboard\` segments.
2. **Server Handler Validation**: Every API handler re-queries fresh user state and enforces role permissions (never trusting client-submitted \`role\` fields on profile updates or signup).
3. **Database Row Level Security (RLS)**: PostgreSQL policies guarantee that even direct query layers enforce tenant and user ownership boundaries.`,
      coverImage: '/images/enterprise-partnership.webp',
      author: 'Adimire Engineering Team',
      readTime: '7 min read',
      tags: JSON.stringify(['Cybersecurity', 'RBAC', 'Next.js', 'Supabase RLS']),
      category: 'Security',
      isPublished: true,
      publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    },
    {
      slug: 'agritech-digitization-offline-first-patterns',
      title: 'Designing Offline-Resilient Mobile Workflows for Agricultural Networks',
      excerpt: 'Practical lessons in reducing form friction, validating inputs locally, and building dependable mobile tools for variable cellular connectivity.',
      content: `Rural logistics and farmgate markets cannot assume uninterrupted high-speed connectivity. Software designed only for studio Wi-Fi breaks immediately in the field.

### Field-First Mobile Design
- **Local Queue Persistence**: Store form drafts and critical catalog reads in local SQLite storage before syncing securely over HTTPS when connectivity returns.
- **Minimalist Screens**: Prioritize high-contrast typography, concise choices, and clear confirmation banners over dense desktop-ported tables.`,
      coverImage: '/images/logistics-industry.webp',
      author: 'Adimire Engineering Team',
      readTime: '5 min read',
      tags: JSON.stringify(['Mobile UX', 'Offline Sync', 'AgriTech', 'Architecture']),
      category: 'Product Engineering',
      isPublished: true,
      publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const b of blogsData) {
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: b,
      create: b,
    });
  }
  console.log(`Seeded ${blogsData.length} technical insights.`);

  // 7. Seed Accurate Careers & Internships (NO guaranteed PPO / NO fabricated perks or stipends)
  const canonicalCareerSlugs = [
    'senior-full-stack-engineer',
    'ui-ux-product-designer',
    'ai-ml-solutions-engineer',
    'frontend-developer-intern',
    'devops-cloud-engineer',
  ];

  await prisma.careerOpening.deleteMany({
    where: { slug: { notIn: canonicalCareerSlugs } },
  });

  const careersData = [
    {
      slug: 'senior-full-stack-engineer',
      title: 'Full-Stack Software Engineer (Next.js & TypeScript)',
      department: 'Core Engineering',
      location: 'Narhe, Pune / Hybrid',
      type: 'FULL_TIME',
      experience: '2–5 Years',
      description: 'Join our Narhe, Pune engineering team to design, build, and maintain full-stack Next.js, TypeScript, and PostgreSQL web platforms with clean security and testing practices.',
      requirements: JSON.stringify([
        'Strong hands-on proficiency in TypeScript, React 18, and Next.js App Router',
        'Experience designing relational schemas and APIs with Prisma and PostgreSQL',
        'Solid understanding of authentication, RBAC authorization, and input validation',
        'Familiarity with Tailwind CSS and accessible responsive frontend craft',
      ]),
      responsibilities: JSON.stringify([
        'Build modular frontend pages, API routes, and administrative tools',
        'Participate in code reviews, type safety improvements, and performance testing',
        'Collaborate with designers and project stakeholders on clear technical specs',
      ]),
      perks: JSON.stringify([
        'Direct architectural ownership on real web and SaaS engineering projects',
        'Structured code reviews and collaborative Pune workspace environment',
        'Transparent growth path aligned with project contributions',
      ]),
      isActive: true,
    },
    {
      slug: 'ui-ux-product-designer',
      title: 'UI/UX & Digital Product Designer',
      department: 'Design & Experience',
      location: 'Narhe, Pune / Hybrid',
      type: 'FULL_TIME',
      experience: '2–4 Years',
      description: 'Craft refined editorial interfaces, design systems, and clean dashboard workflows in Figma for client web applications and internal software suites.',
      requirements: JSON.stringify([
        'Portfolio showcasing clean, modern web applications and component systems in Figma',
        'Strong command of typography hierarchy, whitespace, and accessibility contrast',
        'Practical understanding of how Figma tokens map to Tailwind CSS',
      ]),
      responsibilities: JSON.stringify([
        'Create wireframes, design tokens, and interactive prototypes for client & internal apps',
        'Partner closely with frontend engineers to maintain design precision in code',
        'Conduct usability walkthroughs and simplify complex multi-step user journeys',
      ]),
      perks: JSON.stringify([
        'High-impact design ownership from discovery through shipped product',
        'Close collaboration with engineering teams',
        'Supportive studio environment in Narhe, Pune',
      ]),
      isActive: true,
    },
    {
      slug: 'ai-ml-solutions-engineer',
      title: 'AI & Automation Software Engineer',
      department: 'Intelligent Systems',
      location: 'Narhe, Pune / Hybrid',
      type: 'FULL_TIME',
      experience: '1–4 Years',
      description: 'Engineer grounded retrieval (RAG) workflows, structured document processing APIs, and safe LLM integrations backed by Python and TypeScript services.',
      requirements: JSON.stringify([
        'Experience building Python (FastAPI) or TypeScript backend services',
        'Practical understanding of embeddings, vector search, and structured JSON extraction',
        'Focus on validation guardrails, PII protection, and reliable error handling',
      ]),
      responsibilities: JSON.stringify([
        'Design and integrate document indexing and retrieval pipelines cleanly into web apps',
        'Build evaluation test suites to benchmark output schema accuracy',
        'Maintain clear security and API cost boundaries across deployments',
      ]),
      perks: JSON.stringify([
        'Focused applied engineering rather than hype-driven experimentation',
        'Opportunity to ship complete AI features into real web applications',
        'Collaborative team culture in Pune',
      ]),
      isActive: true,
    },
    {
      slug: 'frontend-developer-intern',
      title: 'Frontend Development Intern (React & Next.js)',
      department: 'Engineering Internship',
      location: 'Narhe, Pune (On-Site / Hybrid)',
      type: 'INTERNSHIP',
      experience: 'Students & Recent Graduates',
      description: 'A structured training and project internship focused on practical React, TypeScript, Tailwind CSS, and Next.js development under senior developer mentorship. Note: Selection for future full-time roles is evaluated strictly on performance and open headcount; no PPO or placement guarantee is implied.',
      requirements: JSON.stringify([
        'Working fundamentals of HTML, CSS, JavaScript (ES6+), and React components',
        'Basic familiarity with Git version control and REST API consumption',
        'Willingness to write clean code, accept code review feedback, and learn systematically',
      ]),
      responsibilities: JSON.stringify([
        'Implement responsive UI components and test cross-browser layout behavior',
        'Assist engineers with bug fixes, form validation, and documentation',
        'Participate in structured sprint standups and review sessions',
      ]),
      perks: JSON.stringify([
        'Hands-on code review and guided mentorship on real software practices',
        'Exposure to TypeScript, Next.js App Router, Tailwind CSS, and Git workflows',
        'Official internship completion certificate upon successful term completion',
      ]),
      isActive: true,
    },
    {
      slug: 'devops-cloud-engineer',
      title: 'Cloud & DevOps Engineer',
      department: 'Infrastructure',
      location: 'Narhe, Pune / Hybrid',
      type: 'FULL_TIME',
      experience: '2–4 Years',
      description: 'Build and maintain reproducible CI/CD pipelines, Dockerized environments, PostgreSQL backups, and cloud deployment security across client applications.',
      requirements: JSON.stringify([
        'Experience configuring GitHub Actions, Docker containers, and reverse proxies (Nginx)',
        'Working knowledge of AWS/GCP/Vercel/Supabase deployment architectures',
        'Solid Linux fundamentals, TLS management, and database backup automation',
      ]),
      responsibilities: JSON.stringify([
        'Maintain reliable CI build/test checks and deployment workflows',
        'Configure database backups, environment secret boundaries, and uptime checks',
        'Support engineering teams with clean container and cloud setups',
      ]),
      perks: JSON.stringify([
        'Direct influence over infrastructure architecture and security practices',
        'Modern TypeScript & Postgres engineering stack',
        'Collaborative Pune office culture',
      ]),
      isActive: true,
    },
  ];

  for (const c of careersData) {
    await prisma.careerOpening.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
  }
  console.log(`Seeded ${careersData.length} accurate career openings.`);

  // 8. Clean fabricated legacy leads/demos and ensure honest Client evaluation records exist
  const existingClientLead = await prisma.lead.findFirst({
    where: { userId: demoClient.id },
  });

  if (!existingClientLead) {
    await prisma.lead.create({
      data: {
        userId: demoClient.id,
        fullName: 'Demo Client Account',
        email: 'client@adimire.com',
        phone: '+91 9766188988',
        company: 'Evaluation Workspace',
        service: 'Web Development',
        budget: 'Under $15,000',
        message: 'Sample evaluation inquiry connected to the demo CLIENT dashboard so you can inspect how submitted inquiries appear for authenticated users.',
        source: 'seed_demo',
        status: 'IN_DISCUSSION',
        assignedTo: adminUser.name,
        notes: 'Sample evaluation record.',
        activities: {
          create: {
            action: 'Inquiry Logged',
            notes: 'Initial evaluation inquiry seeded for Client Dashboard demonstration.',
            performedBy: 'System Seed',
          },
        },
      },
    });
  }

  const existingUpdate = await prisma.projectUpdate.findFirst({
    where: { userId: demoClient.id },
  });

  if (!existingUpdate) {
    await prisma.projectUpdate.createMany({
      data: [
        {
          userId: demoClient.id,
          projectName: 'Adimire Sample Client Workspace',
          status: 'IN_PROGRESS',
          milestone: 'Phase 1 — Architecture & RBAC Verification',
          summary: 'Demonstration project update entry showing how administrators publish milestone progress directly to a client account.',
          progress: 65,
          updatedBy: adminUser.name,
        },
        {
          userId: demoClient.id,
          projectName: 'Adimire Sample Client Workspace',
          status: 'DELIVERED',
          milestone: 'Discovery & Requirements Sign-off',
          summary: 'Initial technical discovery checklist completed for demonstration workspace.',
          progress: 100,
          updatedBy: adminUser.name,
        },
      ],
    });
  }

  const existingTicket = await prisma.supportTicket.findFirst({
    where: { userId: demoClient.id },
  });

  if (!existingTicket) {
    await prisma.supportTicket.create({
      data: {
        userId: demoClient.id,
        subject: 'Sample Support Inquiry — Architecture Walkthrough & Access',
        category: 'TECHNICAL',
        priority: 'MEDIUM',
        status: 'IN_PROGRESS',
        description:
          'This sample support request demonstrates real-time communication between client accounts and the Adimire Ent engineering desk.',
        replies: {
          create: {
            authorId: adminUser.id,
            authorName: adminUser.name,
            authorRole: 'ADMIN',
            message:
              'Welcome to the Client Portal support desk. Submit follow-up questions here anytime to reach our Narhe, Pune engineering team.',
          },
        },
      },
    });
  }

  // Delete clearly fabricated sample leads/demos from v1 seed if untouched
  await prisma.lead.deleteMany({
    where: {
      email: {
        in: [
          'vikram@singhaniagroup.com',
          'rnair@metrocarehospitals.org',
          'kishore@maharashtraagri.co',
          'elena@veloxfin.io',
        ],
      },
    },
  });

  await prisma.demoRequest.deleteMany({
    where: {
      email: {
        in: [
          'arjun@mehtarealty.com',
          'pooja.iyer@sanjivanicare.in',
          'dinesh@krishicoop.org',
        ],
      },
    },
  });

  // 9. Site Settings (Verified Company Facts Only)
  const settingsData = [
    { key: 'site_title', value: 'Adimire Ent — Software Engineering, Cloud & AI Systems' },
    { key: 'site_tagline', value: 'Transforming Ideas Into Intelligent Digital Solutions' },
    { key: 'contact_email', value: 'hrd@adimire.com' },
    { key: 'contact_phone', value: '+91 9766188988 / +91 9975960000' },
    { key: 'office_address', value: 'Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041' },
    { key: 'website_url', value: 'https://www.adimire.com' },
    {
      key: 'meta_description',
      value: 'Adimire Ent is a Pune-based software engineering studio building custom web applications, mobile apps, AI workflows, cloud infrastructure, and SaaS platforms.',
    },
    {
      key: 'announcement_banner',
      value: 'Adimire Ent — Web, Mobile, AI, Cloud & Custom Software Engineering from Narhe, Pune.',
    },
  ];

  for (const st of settingsData) {
    await prisma.siteSetting.upsert({
      where: { key: st.key },
      update: st,
      create: st,
    });
  }

  console.log('--- Database Seed Completed Successfully! ---');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
