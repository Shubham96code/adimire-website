export type ServiceLayoutVariant =
  | 'web-split'
  | 'mobile-showcase'
  | 'ai-pipeline'
  | 'cloud-topology'
  | 'devops-matrix'
  | 'saas-multi-tenant'
  | 'ux-craft'
  | 'custom-blueprint';

export type ThreeVariant =
  | 'web'
  | 'mobile'
  | 'ai'
  | 'cloud'
  | 'devops'
  | 'saas'
  | 'ux'
  | 'custom';

export interface ServiceSpec {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  icon: string;
  threeVariant: ThreeVariant;
  layoutVariant: ServiceLayoutVariant;
  shortDesc: string;
  fullDesc: string;
  businessProblems: { title: string; desc: string }[];
  approachSteps: { title: string; desc: string }[];
  techStack: string[];
  processSteps: { phase: string; title: string; desc: string }[];
  useCases: { title: string; desc: string }[];
  features: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  relatedProjectSlugs: string[];
  order: number;
  isFeatured: boolean;
}

export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  'website-development': 'web-development',
  'ai-solutions': 'ai-ml',
  'custom-software-development': 'custom-software',
  'ecommerce-development': 'web-development',
  'maintenance-support': 'devops',
  'branding-creative-design': 'ui-ux-design',
  'seo-digital-marketing': 'web-development',
};

export const SERVICES_CATALOG: ServiceSpec[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'Fast, resilient web platforms engineered with modern App Router architecture',
    category: 'Core Engineering',
    icon: 'Globe',
    threeVariant: 'web',
    layoutVariant: 'web-split',
    shortDesc:
      'High-speed, SEO-ready web applications, corporate platforms, and headless commerce storefronts engineered on Next.js, TypeScript, and Edge CDN delivery.',
    fullDesc:
      'We architect production web platforms designed for clarity, accessibility, and fast loading across desktop and mobile networks. From Server Components and API integrations to structured SEO metadata, every layer is built cleanly without bloated templates.',
    businessProblems: [
      {
        title: 'Sluggish Legacy Storefronts & Corporate Sites',
        desc: 'Monolithic themes and heavy client bundles degrade Core Web Vitals, frustrate mobile visitors, and hurt organic search visibility.',
      },
      {
        title: 'Brittle Content & Product Updates',
        desc: 'Hardcoded marketing pages force engineering intervention for routine copy updates, product announcements, or campaign launches.',
      },
      {
        title: 'Disconnected Data Pipelines',
        desc: 'Contact forms, CRM systems, and analytics often sit in separate silos without reliable server-side validation.',
      },
    ],
    approachSteps: [
      {
        title: 'Server-First Rendering Architecture',
        desc: 'Combine React Server Components, static pre-rendering, and incremental revalidation for low latency and strong SEO crawlability.',
      },
      {
        title: 'Typed API & Database Contracts',
        desc: 'Enforce strict schema validation with Zod and Prisma across every form submission, CMS module, and checkout workflow.',
      },
      {
        title: 'Semantic Accessibility & Motion Restraint',
        desc: 'Apply clean typography scales, WCAG-conscious contrast ratios, and reduced-motion fallbacks on interactive visuals.',
      },
    ],
    techStack: ['Next.js 14', 'TypeScript', 'React 18', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL', 'Zod'],
    processSteps: [
      { phase: '01', title: 'Information Architecture', desc: 'Map routes, content schemas, SEO targets, and conversion journeys.' },
      { phase: '02', title: 'Component System Build', desc: 'Develop responsive tokens, navigation primitives, and accessible forms.' },
      { phase: '03', title: 'Backend & CMS Wiring', desc: 'Integrate database models, validation middleware, and role-based editing tools.' },
      { phase: '04', title: 'Audit & Edge Deployment', desc: 'Verify Lighthouse benchmarks, metadata, sitemap generation, and TLS headers.' },
    ],
    useCases: [
      { title: 'Corporate Digital Flagships', desc: 'Multi-page authority platforms with dynamic insights, careers, and client portals.' },
      { title: 'Headless E-Commerce Storefronts', desc: 'Fast product discovery, clean cart flows, and ERP inventory integration.' },
      { title: 'Interactive Product Showcases', desc: 'Selective WebGL/3D showcases paired with lightweight mobile fallbacks.' },
    ],
    features: [
      'Next.js App Router with Server Components & SSR/ISR',
      'Zod client + server input validation & spam hardening',
      'Semantic HTML, Schema.org JSON-LD, XML Sitemap & Robots.txt',
      'Responsive typography with system font optimization',
    ],
    deliverables: [
      'Clean TypeScript & Next.js Git repository',
      'Database schema & migration scripts',
      'CMS / Admin editing workflows',
      'Production deployment configuration & handover guide',
    ],
    faqs: [
      {
        question: 'Can marketing teams update pages without touching code?',
        answer: 'Yes. Dynamic sections such as services, portfolio case studies, insights, and career openings can be managed directly through the role-protected Admin CMS.',
      },
      {
        question: 'How do you handle mobile performance when using rich visuals?',
        answer: 'Heavy interactive WebGL scenes are lazy-loaded cleanly on desktop viewports while serving crisp, lightweight architectural fallbacks on mobile or reduced-motion devices.',
      },
    ],
    relatedProjectSlugs: ['commercecraft-headless-storefront', 'propspace-real-estate-platform'],
    order: 1,
    isFeatured: true,
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    tagline: 'Reliable cross-platform iOS & Android applications built for real-world connectivity',
    category: 'Mobile Engineering',
    icon: 'Smartphone',
    threeVariant: 'mobile',
    layoutVariant: 'mobile-showcase',
    shortDesc:
      'Intuitive iOS and Android mobile experiences built with React Native and Flutter, featuring local persistence, biometric security, and clean API synchronization.',
    fullDesc:
      'Field teams, agricultural producers, hospital staff, and everyday consumers operate on variable mobile networks. We engineer mobile applications that prioritize responsive gestures, predictable offline queueing, and secure token handling.',
    businessProblems: [
      {
        title: 'Broken Workflows on Poor Cellular Networks',
        desc: 'Apps that freeze or lose form state in low-bandwidth zones fail users working on-site or in rural regions.',
      },
      {
        title: 'Duplicated Cost Across iOS & Android Teams',
        desc: 'Maintaining separate native codebases slows down releases and introduces divergent business logic.',
      },
      {
        title: 'Complex Onboarding & High Drop-Off',
        desc: 'Cluttered screens and multi-step forms reduce daily active adoption among non-technical field users.',
      },
    ],
    approachSteps: [
      {
        title: 'Offline-First State Sync',
        desc: 'Cache critical records locally and queue mutations cleanly until network connectivity stabilizes.',
      },
      {
        title: 'Unified Cross-Platform Core',
        desc: 'Share typed API contracts and state validation across iOS and Android with native platform UI polish.',
      },
      {
        title: 'Secure Token & Device Storage',
        desc: 'Store authentication credentials inside OS Keychain / Keystore rather than unencrypted local storage.',
      },
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'SQLite', 'REST / GraphQL', 'Firebase Messaging', 'OAuth 2.0'],
    processSteps: [
      { phase: '01', title: 'Field Journey Mapping', desc: 'Identify offline constraints, hardware touchpoints, and primary user flows.' },
      { phase: '02', title: 'Interactive Prototype', desc: 'Validate navigation ergonomics and thumb-zone interactions before coding.' },
      { phase: '03', title: 'Core App & Sync Engine', desc: 'Build screens, local database caching, push notifications, and secure auth.' },
      { phase: '04', title: 'Store Readiness & QA', desc: 'Test across screen sizes, bundle release artifacts, and configure telemetry.' },
    ],
    useCases: [
      { title: 'AgriTech Producer & Logistics Apps', desc: 'Simple regional-friendly listing workflows and dispatch status tracking.' },
      { title: 'Real Estate Field Inspection & CRM', desc: 'Site visit check-ins, unit availability lookups, and buyer follow-up alerts.' },
      { title: 'Clinic Staff & Outpatient Companions', desc: 'Appointment queue visibility, lab report access, and schedule notifications.' },
    ],
    features: [
      'Cross-platform React Native / Flutter codebase',
      'Local persistence & conflict-safe background sync',
      'Role-scoped mobile API endpoints & secure session refresh',
      'Push notification channels & deep-link routing',
    ],
    deliverables: [
      'iOS & Android application source code',
      'Signed release builds & store submission checklist',
      'Backend API & sync specification',
      'QA device matrix test report',
    ],
    faqs: [
      {
        question: 'Do you build separate apps or cross-platform apps?',
        answer: 'We evaluate each project individually, typically recommending React Native or Flutter to share business logic while retaining native performance and hardware access.',
      },
      {
        question: 'Can the mobile app share the same backend as our web platform?',
        answer: 'Yes. We design unified REST APIs and PostgreSQL schemas so web portals and mobile clients read and write consistent real-time state.',
      },
    ],
    relatedProjectSlugs: ['kisansetu-agritech-platform', 'propspace-real-estate-platform'],
    order: 2,
    isFeatured: true,
  },
  {
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    tagline: 'Pragmatic AI workflows, retrieval pipelines, and human-supervised automation',
    category: 'Intelligent Systems',
    icon: 'Cpu',
    threeVariant: 'ai',
    layoutVariant: 'ai-pipeline',
    shortDesc:
      'Production-focused LLM integrations, Retrieval-Augmented Generation (RAG), document extraction, and decision-support workflows with strict privacy boundaries.',
    fullDesc:
      'Artificial intelligence delivers real value when embedded cleanly into existing operational workflows—not bolted on as an isolated toy chatbot. We design grounded RAG architectures, structured extraction pipelines, and transparent human-in-the-loop review queues.',
    businessProblems: [
      {
        title: 'Manual Document & Ticket Triage',
        desc: 'Operations teams spend hours extracting fields from PDFs, invoices, and unstructured inquiries by hand.',
      },
      {
        title: 'Unverified AI Hallucinations',
        desc: 'Generic prompt wrappers fabricate policy answers when they lack grounded organizational context.',
      },
      {
        title: 'Enterprise Data Privacy Concerns',
        desc: 'Sending sensitive client PII or healthcare files to unconfigured third-party endpoints creates compliance exposure.',
      },
    ],
    approachSteps: [
      {
        title: 'Citation-Grounded RAG Pipelines',
        desc: 'Index verified internal documentation with chunk provenance so responses cite authoritative sources.',
      },
      {
        title: 'Deterministic Schema Extraction',
        desc: 'Validate model outputs against strict JSON schemas before writing any record into production databases.',
      },
      {
        title: 'Human-in-the-Loop Approval Gates',
        desc: 'Route low-confidence classifications or sensitive actions to human reviewers inside the admin dashboard.',
      },
    ],
    techStack: ['Python', 'FastAPI', 'TypeScript', 'pgvector', 'LangChain', 'Structured JSON Outputs', 'Docker'],
    processSteps: [
      { phase: '01', title: 'Workflow Audit', desc: 'Pinpoint repetitive bottlenecks where structured inference adds measurable value.' },
      { phase: '02', title: 'Data Hygiene & Chunking', desc: 'Prepare clean document pipelines, redaction filters, and vector indexes.' },
      { phase: '03', title: 'Evaluation Harness', desc: 'Benchmark accuracy, latency, and fallback paths against golden test cases.' },
      { phase: '04', title: 'Guarded Rollout', desc: 'Integrate into internal tools with token quotas, audit logs, and manual overrides.' },
    ],
    useCases: [
      { title: 'Inquiry Classification & Routing', desc: 'Summarize incoming technical briefs and suggest appropriate engineering divisions.' },
      { title: 'Structured Document Parsing', desc: 'Extract line items from uploaded specifications, receipts, or PDF applications.' },
      { title: 'Internal Engineering Knowledge Search', desc: 'Query architecture runbooks and onboarding docs securely with role access controls.' },
    ],
    features: [
      'Grounded RAG indexing with source citations',
      'PII scrubbing & server-side API key isolation',
      'Zod / Pydantic output validation & retry guards',
      'Prompt versioning & cost/latency observability hooks',
    ],
    deliverables: [
      'Containerized AI microservice or Next.js API routes',
      'Vector indexing & ingestion pipeline',
      'Evaluation dataset & accuracy benchmark suite',
      'Guardrail & fallback runbook documentation',
    ],
    faqs: [
      {
        question: 'Are paid third-party AI APIs mandatory?',
        answer: 'Architecture stays model-agnostic—we can target open-weight self-hosted models or standard commercial endpoints depending on your privacy and budget policies.',
      },
      {
        question: 'How do you prevent AI features from writing bad database records?',
        answer: 'Every model response passes through strict schema validation and optional human confirmation before modifying persistent records.',
      },
    ],
    relatedProjectSlugs: ['medpulse-clinical-os', 'coresync-enterprise-erp'],
    order: 3,
    isFeatured: true,
  },
  {
    slug: 'cloud-computing',
    title: 'Cloud Computing',
    tagline: 'Resilient cloud architectures, managed databases, and right-sized infrastructure',
    category: 'Cloud & Infrastructure',
    icon: 'Cloud',
    threeVariant: 'cloud',
    layoutVariant: 'cloud-topology',
    shortDesc:
      'Scalable cloud architectures across AWS, GCP, Supabase, and Vercel designed for predictable cost, high availability, and encrypted data persistence.',
    fullDesc:
      'Reliable software depends on clean infrastructure boundaries. We help teams migrate fragile single-server setups onto reproducible cloud topologies with isolated networks, managed backups, and environment-separated deployments.',
    businessProblems: [
      {
        title: 'Unpredictable Cloud Bills & Idle Compute',
        desc: 'Over-provisioned virtual machines and unoptimized database queries waste monthly infrastructure budgets.',
      },
      {
        title: 'Single-Point-of-Failure Deployments',
        desc: 'Manual FTP uploads and co-located databases expose applications to outages during traffic spikes or OS updates.',
      },
      {
        title: 'Inconsistent Staging vs. Production Environments',
        desc: 'Configuration drift causes unexpected breakages during production releases.',
      },
    ],
    approachSteps: [
      {
        title: 'Infrastructure as Code',
        desc: 'Declare networking, storage buckets, and managed databases reproducibly instead of clicking manually in consoles.',
      },
      {
        title: 'Least-Privilege Identity & Secrets Isolation',
        desc: 'Enforce strict IAM policies, environment secret stores, and private database subnets.',
      },
      {
        title: 'Stateless Compute + Managed Storage',
        desc: 'Separate application containers from object storage and relational databases for clean horizontal scaling.',
      },
    ],
    techStack: ['AWS', 'Google Cloud', 'Vercel Edge', 'Supabase PostgreSQL', 'Terraform', 'Cloudflare', 'S3 / R2 Storage'],
    processSteps: [
      { phase: '01', title: 'Topology & Cost Review', desc: 'Audit existing workloads, storage footprints, and bandwidth patterns.' },
      { phase: '02', title: 'Architecture Design', desc: 'Define VPC boundaries, database replication, CDN caching, and failover rules.' },
      { phase: '03', title: 'Provisioning & Migration', desc: 'Roll out IaC templates, transfer data safely, and validate DNS/TLS routing.' },
      { phase: '04', title: 'Observability & Backup Drills', desc: 'Configure health alerts, automated snapshots, and recovery playbooks.' },
    ],
    useCases: [
      { title: 'SQLite-to-PostgreSQL Cloud Upgrades', desc: 'Upgrade prototype databases into resilient, pooled PostgreSQL with automated backups.' },
      { title: 'Private Document & Resume Storage', desc: 'Signed URLs and private storage buckets with authenticated server downloads.' },
      { title: 'Global CDN & Edge Acceleration', desc: 'Low-latency static and ISR asset delivery with DDoS protection.' },
    ],
    features: [
      'Serverless + containerized hybrid cloud blueprints',
      'Managed PostgreSQL pooling & automated point-in-time snapshots',
      'Private object storage with signed download URLs',
      'Strict TLS 1.3 transport & CORS/CSP policy headers',
    ],
    deliverables: [
      'Cloud architecture diagrams & Terraform modules',
      'Environment configuration & secrets checklist',
      'Backup verification & disaster recovery SOP',
      'Cost optimization audit report',
    ],
    faqs: [
      {
        question: 'Can you help transition a prototype app to scalable cloud infrastructure?',
        answer: 'Yes. We design clean migration paths from local SQLite prototypes to managed PostgreSQL (such as Supabase or RDS) with zero codebase rewrites.',
      },
      {
        question: 'Do we keep full ownership of our cloud accounts?',
        answer: 'Always. All infrastructure runs directly inside your organization’s cloud accounts with full admin ownership.',
      },
    ],
    relatedProjectSlugs: ['cloudops-observability-blueprint', 'coresync-enterprise-erp'],
    order: 4,
    isFeatured: true,
  },
  {
    slug: 'devops',
    title: 'DevOps & Automation',
    tagline: 'Automated CI/CD pipelines, container orchestration, and observable releases',
    category: 'Cloud & Infrastructure',
    icon: 'Server',
    threeVariant: 'devops',
    layoutVariant: 'devops-matrix',
    shortDesc:
      'Streamlined GitHub Actions workflows, Docker containerization, automated test gates, preview deployments, and proactive production monitoring.',
    fullDesc:
      'Shipping software safely shouldn’t require stressful weekend maintenance windows. We build disciplined engineering pipelines where every pull request runs type checks, linting, security scans, and builds into an isolated preview environment before merging.',
    businessProblems: [
      {
        title: 'Manual, Error-Prone Deployments',
        desc: 'SSHing into production servers to run build commands causes downtime and inconsistent dependency states.',
      },
      {
        title: 'Silent Regressions Reaching Users',
        desc: 'Lack of automated TypeScript, build, and smoke checks allows broken routes into production.',
      },
      {
        title: 'Blind Incident Response',
        desc: 'Without structured logs and health checks, teams learn about errors from frustrated customers first.',
      },
    ],
    approachSteps: [
      {
        title: 'Pull-Request Quality Gates',
        desc: 'Run automated type-checking, dependency audits, and build verification before any merge to main.',
      },
      {
        title: 'Immutable Container & Preview Releases',
        desc: 'Generate clean build artifacts and isolated Vercel / Docker preview links for every feature branch.',
      },
      {
        title: 'Structured Telemetry & Audit Logging',
        desc: 'Track API health, deployment rollbacks, and administrative audit events cleanly.',
      },
    ],
    techStack: ['GitHub Actions', 'Docker', 'Kubernetes', 'Vercel CI/CD', 'Prometheus', 'Grafana', 'Nginx'],
    processSteps: [
      { phase: '01', title: 'Pipeline Assessment', desc: 'Identify bottlenecks in branching, testing, and environment promotion.' },
      { phase: '02', title: 'Container & CI Setup', desc: 'Author Dockerfiles and GitHub Actions check workflows.' },
      { phase: '03', title: 'Preview & Rollback Flows', desc: 'Wire branch previews and one-click rollback safeguards.' },
      { phase: '04', title: 'Monitoring & Alerts', desc: 'Establish uptime checks, error thresholds, and team runbooks.' },
    ],
    useCases: [
      { title: 'Next.js Automated Vercel Pipelines', desc: 'Branch preview links, environment isolation, and instant production promotion.' },
      { title: 'Microservice Container Stacks', desc: 'Multi-service Docker Compose and Kubernetes Helm deployment manifests.' },
      { title: '24/7 Maintenance & Security Patching', desc: 'Scheduled dependency updates, vulnerability scans, and SLA health checks.' },
    ],
    features: [
      'GitHub Actions CI checks (TypeScript, Lint, Build, Test)',
      'Zero-downtime rolling or atomic deployments',
      'Automated preview environments per feature branch',
      'Environment parity across dev, staging, and production',
    ],
    deliverables: [
      'GitHub Actions CI/CD workflow files',
      'Multi-stage Dockerfile & compose configurations',
      'Monitoring & incident response checklist',
      'Secret rotation & branch protection guide',
    ],
    faqs: [
      {
        question: 'Can you set up CI/CD on our existing GitHub + Vercel project?',
        answer: 'Yes. We preserve your existing repository history and production domain while hardening build checks and environment segregation.',
      },
      {
        question: 'What happens if a bad deployment occurs?',
        answer: 'Atomic deployment history allows instant one-click rollback to the prior verified release artifact.',
      },
    ],
    relatedProjectSlugs: ['cloudops-observability-blueprint'],
    order: 5,
    isFeatured: false,
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    tagline: 'Multi-tenant software products built for subscriptions, RBAC, and rapid iteration',
    category: 'Product Engineering',
    icon: 'Layers',
    threeVariant: 'saas',
    layoutVariant: 'saas-multi-tenant',
    shortDesc:
      'End-to-end engineering of B2B and vertical SaaS products featuring multi-tenant isolation, role-based access control, billing architecture, and client portals.',
    fullDesc:
      'Building a software product that serves dozens or thousands of organizations requires deliberate multi-tenancy from day one. We partner with founders and domain experts to turn validated industry workflows into clean, maintainable SaaS platforms.',
    businessProblems: [
      {
        title: 'Data Leakage Risk Across Tenant Organizations',
        desc: 'Bolting tenant filters onto single-user queries late in development creates severe authorization bugs.',
      },
      {
        title: 'Rigid Hardcoded Roles & Permissions',
        desc: 'Early products often lack clear separation between platform admins, content editors, and external client users.',
      },
      {
        title: 'Sprawling, Unmaintainable MVPs',
        desc: 'Rushed prototypes collapse when real customers request team invites, audit logs, and reporting.',
      },
    ],
    approachSteps: [
      {
        title: 'Modular Monolith First',
        desc: 'Keep domains cleanly separated in TypeScript modules sharing ACID relational integrity without premature microservice overhead.',
      },
      {
        title: 'Database & Server RBAC Enforcement',
        desc: 'Enforce organization and role authorization in middleware, API handlers, and Postgres Row Level Security.',
      },
      {
        title: 'Clean Onboarding & Tenant Portals',
        desc: 'Provide intuitive self-serve client dashboards alongside internal admin operations consoles.',
      },
    ],
    techStack: ['Next.js', 'PostgreSQL', 'Supabase RLS', 'Prisma ORM', 'TypeScript', 'Redis', 'Stripe / Razorpay'],
    processSteps: [
      { phase: '01', title: 'Domain & Tenant Modeling', desc: 'Design multi-tenant database schemas, RBAC roles, and audit logs.' },
      { phase: '02', title: 'Auth & Security Core', desc: 'Implement signup, verification, password resets, and server guards.' },
      { phase: '03', title: 'Product Modules & Dashboards', desc: 'Build tenant workspaces, interactive tables, and admin controls.' },
      { phase: '04', title: 'Beta Launch & Telemetry', desc: 'Ship cleanly to pilot teams and iterate on real operational feedback.' },
    ],
    useCases: [
      { title: 'Real Estate CRM Suites (PropSpace™)', desc: 'Builder, broker, and buyer workspaces unified in one SaaS architecture.' },
      { title: 'Healthcare & Clinic Portals (MedPulse™)', desc: 'Role-segmented clinical records, OPD queues, and administrative tools.' },
      { title: 'Modular Operations Suites (CoreSync™)', desc: 'Internal ERP, inventory, and client inquiry portals.' },
    ],
    features: [
      'Clean multi-tenant data isolation & Row Level Security',
      'Hierarchical RBAC (Admin / Editor / Client)',
      'Audit trail logging for critical state mutations',
      'Modular schema ready for subscription billing hooks',
    ],
    deliverables: [
      'Full-stack SaaS codebase & database migrations',
      'Admin console & Client self-service portal',
      'RBAC & security policy documentation',
      'API contracts & seed datasets',
    ],
    faqs: [
      {
        question: 'Should a new SaaS launch with microservices?',
        answer: 'Almost never. A clean modular monolith delivers dramatically faster development, ACID transactions, and lower hosting costs while staying easy to split later if needed.',
      },
      {
        question: 'Can you customize your internal prototypes like PropSpace™ or CoreSync™ for our brand?',
        answer: 'Yes. Those internal prototypes demonstrate reusable architectural patterns that can be adapted into custom client solutions.',
      },
    ],
    relatedProjectSlugs: ['propspace-real-estate-platform', 'coresync-enterprise-erp'],
    order: 6,
    isFeatured: true,
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    tagline: 'Editorial interfaces, clear information hierarchy, and disciplined design systems',
    category: 'Design & Experience',
    icon: 'Palette',
    threeVariant: 'ux',
    layoutVariant: 'ux-craft',
    shortDesc:
      'Human-centered product design, interactive Figma prototypes, responsive design tokens, and subtle motion choreography inspired by international engineering standards.',
    fullDesc:
      'Enterprise software shouldn’t feel overwhelming or dated. We apply generous whitespace, refined typography, crisp surface elevation, and purposeful micro-interactions so complex workflows feel calm and immediate.',
    businessProblems: [
      {
        title: 'Visual Clutter & Cognitive Overload',
        desc: 'Dense tables, competing bright buttons, and inconsistent spacing slow down operator comprehension.',
      },
      {
        title: 'Design-to-Code Drift',
        desc: 'Without shared Tailwind/CSS tokens and reusable primitives, production interfaces quickly diverge from Figma mockups.',
      },
      {
        title: 'Inaccessible & Motion-Heavy Interfaces',
        desc: 'Low-contrast text and gratuitous animations harm readability and fail mobile users.',
      },
    ],
    approachSteps: [
      {
        title: 'Typography & Whitespace Discipline',
        desc: 'Anchor visual hierarchy in clear font sizing, tight tracking on headlines, and breathing room around cards.',
      },
      {
        title: 'Tokenized Component Libraries',
        desc: 'Mirror Figma color, spacing, radius, and elevation variables 1:1 inside Tailwind CSS configs.',
      },
      {
        title: 'Purposeful Micro-Interactions',
        desc: 'Use subtle Framer Motion and CSS transitions to clarify state without blocking input.',
      },
    ],
    techStack: ['Figma', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Three.js / R3F', 'WCAG AA Guidelines'],
    processSteps: [
      { phase: '01', title: 'UX Research & Flow Audit', desc: 'Simplify multi-step workflows and reduce clicks per core task.' },
      { phase: '02', title: 'Wireframes & IA', desc: 'Establish responsive grid structure and mobile navigation ergonomics.' },
      { phase: '03', title: 'Visual Design System', desc: 'Define palette, typography, elevation tokens, and interactive states.' },
      { phase: '04', title: 'Design Handoff & QA', desc: 'Review implemented UI directly in browser alongside engineers.' },
    ],
    useCases: [
      { title: 'Executive SaaS Dashboards', desc: 'Clean metric cards, scannable tables, and responsive sidebars.' },
      { title: 'High-Trust B2B Marketing Platforms', desc: 'Light, crisp editorial layouts that convey international engineering authority.' },
      { title: 'Interactive Product Configurators', desc: 'Smooth 2D/3D product inspection with static mobile fallbacks.' },
    ],
    features: [
      'Complete Figma system & component specifications',
      'Synchronized Tailwind CSS design tokens',
      'Accessible keyboard focus states & reduced-motion support',
      'Responsive breakpoint blueprints across mobile, tablet, desktop',
    ],
    deliverables: [
      'Interactive Figma prototype & component kit',
      'Tailwind design token stylesheet',
      'Motion & interaction specification',
      'Accessibility contrast & layout audit',
    ],
    faqs: [
      {
        question: 'Do you handle both UI/UX design and frontend engineering?',
        answer: 'Yes. Having designers and Next.js engineers work side-by-side preserves visual precision from wireframe through deployment.',
      },
      {
        question: 'Can you redesign an existing slow or dated website?',
        answer: 'Yes—just as we upgrade existing codebases systematically without breaking live URLs or losing SEO structure.',
      },
    ],
    relatedProjectSlugs: ['commercecraft-headless-storefront', 'medpulse-clinical-os'],
    order: 7,
    isFeatured: true,
  },
  {
    slug: 'custom-software',
    title: 'Custom Software',
    tagline: 'Tailored internal systems, workflow automation, and full-ownership architectures',
    category: 'Core Engineering',
    icon: 'Code2',
    threeVariant: 'custom',
    layoutVariant: 'custom-blueprint',
    shortDesc:
      'Bespoke web, API, and operational software built specifically around your organization’s domain rules, legacy integrations, and data security needs.',
    fullDesc:
      'Off-the-shelf tools force businesses to reshape real operational strengths around rigid SaaS defaults. We engineer custom platforms tailored to your exact approval chains, integrations, and security posture—with 100% source ownership.',
    businessProblems: [
      {
        title: 'Spreadsheet Fragility Across Departments',
        desc: 'Critical operational tracking living across emailed spreadsheets leads to version conflicts and lost records.',
      },
      {
        title: 'Rigid Per-Seat SaaS Licensing Costs',
        desc: 'Paying escalating per-user fees for enterprise suites when only 20% of features fit your actual workflow.',
      },
      {
        title: 'Legacy System Silos',
        desc: 'Accounting, inventory, HR, and field collection tools don’t share clean real-time updates.',
      },
    ],
    approachSteps: [
      {
        title: 'Domain-Driven Engineering',
        desc: 'Model database tables and state machines around your exact real-world entities and approval transitions.',
      },
      {
        title: 'Strict Server Validation & Audit Trails',
        desc: 'Log who changed what and when across every sensitive operational record.',
      },
      {
        title: 'Zero Vendor Lock-In',
        desc: 'Built on open-source TypeScript, React, Node.js, and SQL databases that your team owns outright.',
      },
    ],
    techStack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'REST APIs', 'Docker'],
    processSteps: [
      { phase: '01', title: 'Discovery & Spec Workshop', desc: 'Document stakeholders, roles, edge cases, and integration endpoints.' },
      { phase: '02', title: 'Schema & API Contract', desc: 'Lock database design, RBAC rules, and security requirements.' },
      { phase: '03', title: 'Iterative Milestone Delivery', desc: 'Ship tested vertical slices every sprint for hands-on review.' },
      { phase: '04', title: 'Handover & Documentation', desc: 'Deliver clean source, runbooks, and team onboarding.' },
    ],
    useCases: [
      { title: 'Internal Operations & Approval Consoles', desc: 'Role-gated workflow portals unifying requests, documents, and team assignments.' },
      { title: 'Vertical Industry Platforms', desc: 'Custom portals for manufacturing, healthcare administration, logistics, or property.' },
      { title: 'Legacy API Modernization', desc: 'Wrap older internal services behind typed, authenticated modern web interfaces.' },
    ],
    features: [
      'Custom relational schema & server-enforced RBAC',
      'Automated activity timelines & security audit logs',
      'Validated document uploads & clean CSV/JSON exports',
      '100% client-owned open-standard codebase',
    ],
    deliverables: [
      'Documented TypeScript & SQL repository',
      'Database ERD & migration scripts',
      'OpenAPI / endpoint reference documentation',
      'Deployment setup & operational handover guide',
    ],
    faqs: [
      {
        question: 'Who owns the intellectual property of custom software?',
        answer: 'Your organization owns 100% of the custom codebase, database schemas, and documentation.',
      },
      {
        question: 'How do projects stay transparent during development?',
        answer: 'Clients receive regular milestone updates visible inside their authenticated Client Dashboard alongside live preview deployments.',
      },
    ],
    relatedProjectSlugs: ['coresync-enterprise-erp', 'medpulse-clinical-os'],
    order: 8,
    isFeatured: true,
  },
];

export function getServiceBySlug(slug: string): ServiceSpec | undefined {
  const canonical = LEGACY_SERVICE_REDIRECTS[slug] || slug;
  return SERVICES_CATALOG.find((s) => s.slug === canonical);
}
