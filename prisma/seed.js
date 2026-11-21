const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('--- Starting Adimire Database Seed ---');

  // 1. Seed Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('admin123', salt);

  await prisma.user.upsert({
    where: { email: 'admin@adimire.com' },
    update: {},
    create: {
      email: 'admin@adimire.com',
      passwordHash,
      name: 'Adimire Master Admin',
      role: 'ADMIN',
    },
  });
  console.log('Admin user seeded: admin@adimire.com / admin123');

  // 2. Seed Services
  const servicesData = [
    {
      slug: 'website-development',
      title: 'High-Performance Website Development',
      category: 'Core Engineering',
      shortDesc: 'Ultra-fast, SEO-engineered digital storefronts and corporate websites built on Next.js with sub-second page loads and spatial aesthetics.',
      fullDesc: 'We build enterprise-grade websites that combine surgical performance, modern headless architecture, and immersive spatial design. From high-converting digital flagships to complex corporate portals, our web applications achieve perfect Lighthouse scores and benchmark-shattering conversion rates.',
      icon: 'Globe',
      features: JSON.stringify([
        'Next.js App Router Architecture with Server Components',
        'Sub-second Core Web Vitals optimization',
        'Custom WebGL and Spatial 3D interactive elements',
        'Headless CMS integration with instant live preview',
        'Automated edge deployment, CDN caching, and SSL',
        'Accessible, semantic HTML conforming to WCAG 2.1 AA'
      ]),
      deliverables: JSON.stringify([
        'Production Next.js code repository',
        'Full Figma Design System with UI kit',
        'Automated CI/CD pipeline configuration',
        'SEO & Performance audit report'
      ]),
      pricingGuide: 'Starting from $2,500 / Project',
      isFeatured: true,
      order: 1,
    },
    {
      slug: 'mobile-app-development',
      title: 'Native & Cross-Platform Mobile Apps',
      category: 'Core Engineering',
      shortDesc: 'Fluid, high-retention iOS and Android applications developed with React Native and Flutter, powered by resilient offline-first backends.',
      fullDesc: 'From consumer apps with millions of users to mission-critical enterprise field apps, we engineer mobile applications that deliver native performance, tactile haptic feedback, real-time sync, and intuitive spatial UI paradigms.',
      icon: 'Smartphone',
      features: JSON.stringify([
        'Cross-platform React Native & Flutter architecture',
        'Offline-first data sync with local SQLite cache',
        'Native push notifications and biometrics integration',
        'Hardware acceleration and 60fps gesture physics',
        'App Store and Google Play publishing and review support',
        'Real-time analytics and crash telemetry'
      ]),
      deliverables: JSON.stringify([
        'iOS and Android signed production builds',
        'Full source code and API documentation',
        'App store compliance submission package',
        'Post-launch 60-day telemetry monitoring'
      ]),
      pricingGuide: 'Starting from $4,000 / Project',
      isFeatured: true,
      order: 2,
    },
    {
      slug: 'ui-ux-design',
      title: 'Spatial UI/UX & Digital Product Design',
      category: 'Design & Strategy',
      shortDesc: 'Next-generation design systems, spatial computing interfaces, and hyper-intuitive user journeys engineered for maximum user delight.',
      fullDesc: 'We bridge human psychology and futuristic digital aesthetics. Our design team crafts multi-layered glassmorphism interfaces, spatial depth layouts, micro-interactions, and comprehensive design systems in Figma that streamline development velocity.',
      icon: 'Palette',
      features: JSON.stringify([
        'Spatial depth, glassmorphism, and ambient lighting systems',
        'Comprehensive multi-brand design tokens & component libraries',
        'Interactive high-fidelity prototypes with realistic physics',
        'End-to-end user journey mapping and UX research',
        'Accessibility-first color contrast and typography scales',
        'Seamless developer handoff with automated CSS variables'
      ]),
      deliverables: JSON.stringify([
        'Interactive Figma Prototype and Design System',
        'Component specification documentation',
        'Design tokens export (JSON, Tailwind config)',
        'User usability testing synthesis report'
      ]),
      pricingGuide: 'Starting from $2,000 / Project',
      isFeatured: true,
      order: 3,
    },
    {
      slug: 'ecommerce-development',
      title: 'Headless E-commerce & Scalable Marketplaces',
      category: 'Digital Transformation',
      shortDesc: 'Omnichannel commerce platforms with instant checkout, real-time inventory management, and multi-currency international billing.',
      fullDesc: 'Unlock unprecedented cart conversion with headless e-commerce. We build lightning-fast web stores connected to Shopify Plus, Medusa, or custom backends, integrated with Stripe, Razorpay, dynamic shipping calculators, and automated ERP sync.',
      icon: 'ShoppingBag',
      features: JSON.stringify([
        'Instant 1-click checkout with Stripe and UPI support',
        'Real-time automated multi-warehouse inventory tracking',
        'Personalized AI product recommendations and upselling',
        'Automated abandoned cart recovery and WhatsApp notifications',
        'Multi-currency and localized taxation compliance',
        'Integrated B2B wholesale pricing and credit limits'
      ]),
      deliverables: JSON.stringify([
        'Complete Headless E-commerce Web Application',
        'Payment gateway & logistics aggregator integration',
        'Product catalog upload & migration pipeline',
        'Admin dashboard for sales, discounts, and dispatch'
      ]),
      pricingGuide: 'Starting from $3,500 / Project',
      isFeatured: true,
      order: 4,
    },
    {
      slug: 'cloud-computing',
      title: 'Cloud Architecture, DevOps & Kubernetes',
      category: 'Infrastructure',
      shortDesc: 'Resilient cloud infrastructure on AWS, GCP, and Azure with automated Kubernetes orchestration, zero-downtime CI/CD, and cost optimization.',
      fullDesc: 'We architect cloud environments that effortlessly handle traffic surges while eliminating idle overhead. Our DevOps certified engineers implement infrastructure as code (Terraform), container orchestration, and continuous security scanning.',
      icon: 'Cloud',
      features: JSON.stringify([
        'Infrastructure as Code (Terraform, CloudFormation)',
        'Kubernetes container orchestration and auto-scaling',
        'Zero-downtime blue/green CI/CD deployment pipelines',
        'Cloud cost optimization reducing monthly bills by up to 40%',
        'SOC2 and ISO 27001 compliant security hardening',
        '24/7 automated health monitoring and PagerDuty integration'
      ]),
      deliverables: JSON.stringify([
        'Automated Terraform repository for all infrastructure',
        'Production Kubernetes cluster with Helm charts',
        'Prometheus & Grafana observability dashboards',
        'Disaster recovery and failover playbook'
      ]),
      pricingGuide: 'Starting from $2,500 / Month',
      isFeatured: false,
      order: 5,
    },
    {
      slug: 'ai-solutions',
      title: 'Enterprise AI & Intelligent Automation',
      category: 'Digital Transformation',
      shortDesc: 'Custom LLM agents, predictive machine learning models, and automated document processing pipelines that multiply human output.',
      fullDesc: 'Transform legacy business processes into autonomous intelligence engines. We deploy fine-tuned open-source and proprietary models for customer support agents, document parsing, predictive supply chain forecasting, and smart knowledge bases.',
      icon: 'Cpu',
      features: JSON.stringify([
        'Retrieval-Augmented Generation (RAG) on private enterprise data',
        'Autonomous AI agents for customer service and internal operations',
        'Predictive business analytics and demand forecasting',
        'OCR and computer vision document extraction pipelines',
        'Data privacy safeguards with on-premise model deployment options',
        'API connectors to Slack, WhatsApp, CRM, and ERP'
      ]),
      deliverables: JSON.stringify([
        'Deployed AI API endpoints with token usage controls',
        'Vector database setup and embeddings ingestion pipeline',
        'Interactive AI chat and agent management interface',
        'Model evaluation and guardrail safety documentation'
      ]),
      pricingGuide: 'Starting from $4,500 / Project',
      isFeatured: true,
      order: 6,
    },
    {
      slug: 'seo-digital-marketing',
      title: 'Algorithmic SEO & Growth Engineering',
      category: 'Growth & Strategy',
      shortDesc: 'Data-driven search engine dominance, technical programmatic SEO, and precision customer acquisition funnels.',
      fullDesc: 'Rise to the top of Google and AI search engines with technical SEO, semantic structured data, programmatic landing page generation, and ROI-focused digital campaigns.',
      icon: 'TrendingUp',
      features: JSON.stringify([
        'Comprehensive technical SEO architecture & Core Web Vitals',
        'Programmatic SEO generating high-ranking directory pages',
        'Targeted Google Search, LinkedIn, and Meta acquisition campaigns',
        'Conversion Rate Optimization (CRO) and heatmapping audits',
        'High-authority backlink outreach and digital PR',
        'Automated weekly ROI attribution and organic ranking reports'
      ]),
      deliverables: JSON.stringify([
        'Comprehensive Technical SEO Architecture Audit',
        'Monthly keyword ranking and traffic growth reports',
        'Optimized schema markup and robots/sitemap strategy',
        'Full conversion funnel optimization report'
      ]),
      pricingGuide: 'Starting from $1,200 / Month',
      isFeatured: false,
      order: 7,
    },
    {
      slug: 'branding-creative-design',
      title: 'Brand Identity & Visual Storytelling',
      category: 'Design & Strategy',
      shortDesc: 'Memorable brand guidelines, 3D motion graphics, logos, and digital collateral that position your business as an industry category leader.',
      fullDesc: 'We define cohesive brand identities that command authority in saturated markets. From kinetic logos and bespoke 3D assets to comprehensive brand books and marketing collateral, we shape how the world perceives your tech vision.',
      icon: 'Sparkles',
      features: JSON.stringify([
        'Distinctive logo identity with responsive digital variations',
        'Comprehensive brand guidelines (color, typography, voice)',
        '3D product renders, spatial illustrations, and iconography',
        'Marketing collateral, pitch decks, and social media kits',
        'Motion design guidelines for web and video animations',
        'Trademark-ready visual asset exports in vector formats'
      ]),
      deliverables: JSON.stringify([
        'Master Brand Book (PDF & web)',
        'Vector logo master files (.SVG, .AI, .PNG)',
        'Custom 3D visual assets and icon pack',
        'Investor pitch deck template in Figma'
      ]),
      pricingGuide: 'Starting from $1,800 / Project',
      isFeatured: false,
      order: 8,
    },
    {
      slug: 'custom-software-development',
      title: 'Custom Enterprise Software & ERP',
      category: 'Core Engineering',
      shortDesc: 'Bespoke workflow automation, distributed microservices, and specialized internal tools tailored to proprietary operational needs.',
      fullDesc: 'When off-the-shelf software falls short, we build custom enterprise platforms engineered specifically for your exact business logic. Scalable, secure, and built to evolve with zero vendor lock-in.',
      icon: 'Code2',
      features: JSON.stringify([
        'Domain-Driven Design (DDD) with clean modular architecture',
        'Multi-tenant architecture with strict data isolation',
        'Complex role-based permissions and granular access audit trails',
        'Third-party legacy software and hardware API integrations',
        'Automated PDF, Excel, and regulatory report generation',
        'Comprehensive unit, integration, and end-to-end automated tests'
      ]),
      deliverables: JSON.stringify([
        'Enterprise source code with comprehensive test suite',
        'Database architecture schema and migration files',
        'API documentation with Swagger/OpenAPI specifications',
        'Admin user manual and technical handover workshops'
      ]),
      pricingGuide: 'Starting from $5,000 / Project',
      isFeatured: true,
      order: 9,
    },
    {
      slug: 'maintenance-support',
      title: '24/7 SLA Maintenance & Technical Support',
      category: 'Infrastructure',
      shortDesc: 'Continuous uptime monitoring, proactive security patching, dependency upgrades, and guaranteed response SLAs for peace of mind.',
      fullDesc: 'Protect your digital investment with our dedicated technical support team. We proactively monitor production environments, resolve anomalies before they impact customers, and ensure continuous peak performance.',
      icon: 'ShieldCheck',
      features: JSON.stringify([
        '24/7/365 synthetic monitoring and alerting',
        'Sub-15-minute response SLA for critical production incidents',
        'Weekly automated dependency and security vulnerability patching',
        'Automated database backups with point-in-time recovery verification',
        'Monthly performance optimization and resource tuning',
        'Dedicated Slack or Teams channel with lead engineers'
      ]),
      deliverables: JSON.stringify([
        'Monthly SLA Uptime and Incident Report',
        'Verified offsite backup archives',
        'Security vulnerability mitigation logs',
        'Guaranteed engineer availability contract'
      ]),
      pricingGuide: 'Starting from $800 / Month',
      isFeatured: false,
      order: 10,
    },
  ];

  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`Seeded ${servicesData.length} services.`);

  // 3. Seed Flagship Software Products
  const productsData = [
    {
      slug: 'real-estate-management',
      name: 'Adimire PropSpace™',
      tagline: 'Next-Generation Real Estate & Builder Sales Ecosystem',
      category: 'PropTech',
      overview: 'Adimire PropSpace is our flagship real estate operating platform engineered for modern property developers, brokerage firms, and asset managers. It combines interactive 3D floorplan visualizers, automated lead distribution, agent commission tracking, and dynamic customer portals into one unified spatial software suite.',
      features: JSON.stringify([
        {
          title: '3D Interactive Property Showcase',
          desc: 'Immersive virtual site walkthroughs, interactive floor plans, and real-time inventory unit availability with instant booking holds.',
          icon: 'Layers'
        },
        {
          title: 'Lead & Agent Pipeline CRM',
          desc: 'Automated lead ingestion from 99acres, MagicBricks, Meta ads with AI lead scoring and smart agent call routing.',
          icon: 'Users'
        },
        {
          title: 'Builder Milestones & Payment Demands',
          desc: 'Automated construction stage payment demand generation with payment gateway link and instant digitally signed receipts.',
          icon: 'CreditCard'
        },
        {
          title: 'Channel Partner & Broker Portal',
          desc: 'Granular broker commission tracking, registered walk-ins verification, and white-labeled marketing collateral distribution.',
          icon: 'Briefcase'
        },
        {
          title: 'RERA Compliance & Legal Audit Trail',
          desc: 'Built-in document verification repository for allotment letters, agreements for sale, and mandatory RERA regulatory reporting.',
          icon: 'FileCheck'
        }
      ]),
      techStack: JSON.stringify(['Next.js', 'PostgreSQL', 'Three.js', 'Prisma', 'Stripe', 'AWS S3', 'Redis']),
      metrics: JSON.stringify([
        { label: 'Units Sold Digitally', value: '4,200+' },
        { label: 'Lead Response Time', value: '< 90 sec' },
        { label: 'Booking Acceleration', value: '+38%' },
        { label: 'Active Projects Managed', value: '180+' }
      ]),
      status: 'ACTIVE',
      priority: 1,
      isFeatured: true,
      demoUrl: '/demo?product=real-estate-management',
    },
    {
      slug: 'farmer-connect-platform',
      name: 'Adimire KisanSetu™ (Farmer Connect)',
      tagline: 'Direct Agricultural Marketplace & Mandi Logistics Network',
      category: 'AgriTech',
      overview: 'Adimire KisanSetu eliminates predatory middlemen by connecting farmers directly with bulk institutional buyers, food processors, and mandi wholesalers. Featuring multilingual voice queries, live mandi market price indices, crop disease diagnosis, and coordinated farmgate logistics.',
      features: JSON.stringify([
        {
          title: 'Direct Farmgate Produce Listing',
          desc: 'Farmers can list produce lots with photo, expected tonnage, harvest date, and minimum acceptable price via voice or touch.',
          icon: 'ShoppingBag'
        },
        {
          title: 'Live Mandi Price Index & AI Trends',
          desc: 'Real-time price intelligence across 500+ APMC mandis with predictive 14-day price trend forecasts.',
          icon: 'TrendingUp'
        },
        {
          title: 'Bulk Buyer Escrow & Smart Contracting',
          desc: 'Buyer deposit escrow protection ensures 100% payment security before trucks leave the farmgate.',
          icon: 'ShieldCheck'
        },
        {
          title: 'Cold Storage & Logistics Aggregation',
          desc: 'Integrated truck booking, shared cold-chain transport, and drop-off scheduling at regional aggregation hubs.',
          icon: 'Truck'
        },
        {
          title: 'Agronomy Advisor & Soil Health Cards',
          desc: 'AI crop advisory tailored to soil conditions, weather alerts, and recommended organic fertilizers.',
          icon: 'Sprout'
        }
      ]),
      techStack: JSON.stringify(['React Native', 'Node.js', 'PostgreSQL', 'Python AI', 'Twilio Voice', 'Leaflet Maps']),
      metrics: JSON.stringify([
        { label: 'Registered Farmers', value: '35,000+' },
        { label: 'Farmer Income Increase', value: '+24%' },
        { label: 'Tons Produce Traded', value: '82,000+' },
        { label: 'Payment Settlement Time', value: 'Instant' }
      ]),
      status: 'ACTIVE',
      priority: 1,
      isFeatured: true,
      demoUrl: '/demo?product=farmer-connect-platform',
    },
    {
      slug: 'hospital-management-system',
      name: 'Adimire MedPulse™ EHR & Hospital OS',
      tagline: 'Integrated Clinical EHR, OPD/IPD & Healthcare Intelligence',
      category: 'HealthTech',
      overview: 'A HIPAA/ABDM-compliant hospital information system unifying patient electronic health records, doctor appointment scheduling, bed allocation, pharmacy dispensary, radiology PACS, and automated insurance TPA billing.',
      features: JSON.stringify([
        {
          title: 'Unified Electronic Health Records (EHR)',
          desc: 'Longitudinal clinical records with diagnosis history, lab values, prescriptions, and allergy alerts.',
          icon: 'Activity'
        },
        {
          title: 'Smart OPD Queuing & Doctor Scheduler',
          desc: 'Self-check-in kiosk tokens, dynamic waiting room displays, and teleconsultation video rooms.',
          icon: 'Calendar'
        },
        {
          title: 'IPD Ward & ICU Bed Management',
          desc: 'Visual bed occupancy grid with nursing station notes, vitals telemetry, and discharge workflow.',
          icon: 'Bed'
        },
        {
          title: 'Integrated Pharmacy & Barcode Dispensing',
          desc: 'Inventory batch tracking, expiry alerts, doctor order sync, and automated billing integration.',
          icon: 'Package'
        },
        {
          title: 'Cashless Insurance & TPA Pre-Auth',
          desc: 'Digital claims processing, pre-authorization document vault, and co-pay calculation engine.',
          icon: 'FileText'
        }
      ]),
      techStack: JSON.stringify(['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'HL7/FHIR Standards', 'Docker']),
      metrics: JSON.stringify([
        { label: 'Patient Records Managed', value: '1.2M+' },
        { label: 'Bed Turnaround Time', value: '-35%' },
        { label: 'Billing Error Reduction', value: '99.4%' },
        { label: 'Hospitals Powered', value: '45+' }
      ]),
      status: 'ACTIVE',
      priority: 2,
      isFeatured: true,
      demoUrl: '/demo?product=hospital-management-system',
    },
    {
      slug: 'restaurant-billing-pos',
      name: 'Adimire DineFlow™ Cloud POS',
      tagline: 'High-Speed Restaurant POS, Kitchen Display & Table QR System',
      category: 'FoodTech',
      overview: 'Engineered for fast-paced dining establishments, cloud kitchens, and multi-outlet cafes. DineFlow handles instant table ordering, wireless kitchen display tickets (KDT), recipe inventory costing, and automated UPI billing in 3 taps.',
      features: JSON.stringify([
        {
          title: 'Ultra-Fast 3-Tap Billing & Split Check',
          desc: 'Supports offline billing during internet drops, touch optimized interface, and instant thermal printing.',
          icon: 'Zap'
        },
        {
          title: 'Interactive QR Table Ordering',
          desc: 'Guests scan table QR code to browse visual menu, customize items, and place direct orders to kitchen.',
          icon: 'QrCode'
        },
        {
          title: 'Kitchen Display System (KDS)',
          desc: 'Color-coded cook time timers, order prep routing between bar and kitchen, and bump bar support.',
          icon: 'Utensils'
        },
        {
          title: 'Recipe Costing & Raw Material Inventory',
          desc: 'Real-time deduction of cheese, tomatoes, and ingredients as dishes are ordered to prevent pilferage.',
          icon: 'PieChart'
        },
        {
          title: 'Swiggy & Zomato Aggregator Sync',
          desc: 'Centralized menu catalog sync and single-dashboard order acceptance with automated courier handoff.',
          icon: 'Share2'
        }
      ]),
      techStack: JSON.stringify(['React', 'Node.js', 'SQLite/Postgres', 'WebSockets', 'Electron', 'Thermal SDK']),
      metrics: JSON.stringify([
        { label: 'Orders Processed Daily', value: '95,000+' },
        { label: 'Average Table Turn Time', value: '-14 min' },
        { label: 'Food Waste Reduction', value: '18%' },
        { label: 'Restaurant Outlets', value: '320+' }
      ]),
      status: 'ACTIVE',
      priority: 3,
      isFeatured: false,
      demoUrl: '/demo?product=restaurant-billing-pos',
    },
    {
      slug: 'crm-erp-solutions',
      name: 'Adimire CoreSync™ Enterprise ERP',
      tagline: 'Modular Business Suite: CRM, Supply Chain, Accounting & HRMS',
      category: 'Enterprise',
      overview: 'CoreSync replaces disconnected spreadsheets and legacy ERPs with a unified real-time operational engine. Connect customer pipelines, purchase orders, inventory warehouses, GST accounting, and employee payroll in one place.',
      features: JSON.stringify([
        {
          title: '360° Customer Pipeline CRM',
          desc: 'Lead scoring, automated email cadence, deal stage probability, and quotation to invoice generation.',
          icon: 'BarChart3'
        },
        {
          title: 'Double-Entry Accounting & GST Invoicing',
          desc: 'Automated bank reconciliation, tax filing reports (GSTR 1/3B), and instant profit & loss statements.',
          icon: 'DollarSign'
        },
        {
          title: 'Multi-Warehouse Inventory & POs',
          desc: 'Serial/batch number tracking, re-order level triggers, and automated vendor purchase requisitions.',
          icon: 'Boxes'
        },
        {
          title: 'HRMS, Attendance & Automated Payroll',
          desc: 'Biometric device sync, leave policies, salary slip generation, and statutory tax deductions.',
          icon: 'UserCheck'
        },
        {
          title: 'Configurable Executive Dashboards',
          desc: 'Custom KPI cards, cash flow projections, and cross-department operational analytics.',
          icon: 'LayoutDashboard'
        }
      ]),
      techStack: JSON.stringify(['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Tailwind', 'Prisma']),
      metrics: JSON.stringify([
        { label: 'Operational Efficiency', value: '+42%' },
        { label: 'Monthly Invoices Processed', value: '250K+' },
        { label: 'System Uptime SLA', value: '99.98%' },
        { label: 'Enterprises Active', value: '85+' }
      ]),
      status: 'ACTIVE',
      priority: 2,
      isFeatured: true,
      demoUrl: '/demo?product=crm-erp-solutions',
    },
    {
      slug: 'society-management-software',
      name: 'Adimire ResidentOS™ Smart Community',
      tagline: 'Gated Society Management, Security Gate Pass & Automated Billing',
      category: 'PropTech',
      overview: 'ResidentOS transforms residential societies and commercial complexes into smart communities. Handles visitor digital authorization, automated maintenance billing with UPI reconciliation, amenity booking, and complaint resolution.',
      features: JSON.stringify([
        {
          title: 'Security Gatekeeper & Visitor Pass',
          desc: 'Resident instant notification for guests, delivery agents, cabs, and maid entry verification.',
          icon: 'ShieldCheck'
        },
        {
          title: 'Automated Maintenance Dues & Receipts',
          desc: 'Auto-calculates flat square-foot dues, sends WhatsApp reminders, and reconciles payments directly.',
          icon: 'Receipt'
        },
        {
          title: 'Amenity & Clubhouse Reservation',
          desc: 'Slot booking for swimming pool, banquet hall, and tennis courts with dynamic deposit collection.',
          icon: 'Key'
        },
        {
          title: 'Complaint Ticketing & Vendor Dispatch',
          desc: 'Tenants log plumbing/electrical tickets with photo; committee monitors resolution SLA and costs.',
          icon: 'Wrench'
        },
        {
          title: 'Digital Noticeboard & AGM Voting',
          desc: 'Secure polling for resident decisions, minutes of meeting repository, and emergency SOS broadcast.',
          icon: 'Megaphone'
        }
      ]),
      techStack: JSON.stringify(['React Native', 'Next.js', 'PostgreSQL', 'Firebase Cloud Messaging', 'Razorpay']),
      metrics: JSON.stringify([
        { label: 'Homes Connected', value: '65,000+' },
        { label: 'Maintenance Collection Rate', value: '97.5%' },
        { label: 'Gate Security Passes', value: '2.5M+' },
        { label: 'Communities Onboarded', value: '240+' }
      ]),
      status: 'ACTIVE',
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
  console.log(`Seeded ${productsData.length} software products.`);

  // 4. Seed Industries
  const industriesData = [
    {
      slug: 'real-estate',
      name: 'Real Estate & Infrastructure',
      icon: 'Building2',
      headline: 'Digitizing the Physical World with Spatial Real Estate Platforms',
      description: 'We build end-to-end PropTech platforms, virtual 3D leasing suites, CRM pipelines, and facility automation tools that compress transaction cycles from months to days.',
      challenges: JSON.stringify([
        'Fragmented lead sources leading to delayed broker follow-ups',
        'Inefficient offline construction milestone billing and manual receipts',
        'Lack of immersive remote viewing tools for overseas investors'
      ]),
      solutions: JSON.stringify([
        'Centralized multi-channel lead ingestion with sub-90-second SLA',
        'Automated demand letter generation connected to banking gateways',
        'Interactive 3D WebGL unit floorplans with spatial sun-path visualization'
      ]),
      keyBenefits: JSON.stringify([
        '38% faster property sales velocity',
        'Zero manual reconciliation errors in builder escrow accounts',
        'Complete regulatory RERA compliance archiving'
      ]),
      stats: JSON.stringify([
        { label: 'Units Digitized', value: '14,000+' },
        { label: 'Client Sales Growth', value: '+35%' }
      ]),
      order: 1,
    },
    {
      slug: 'agriculture',
      name: 'Agriculture & Agri-Business',
      icon: 'Sprout',
      headline: 'Empowering Farmers with Transparent Marketplaces & Supply Chain Telemetry',
      description: 'Bridging the divide between agrarian producers and institutional markets through mobile-first marketplace platforms, IoT crop telemetry, and automated mandi pricing.',
      challenges: JSON.stringify([
        'Opaque price discovery dominated by intermediaries',
        'High post-harvest losses due to uncoordinated logistics and cold-chain',
        'Limited digital literacy requiring intuitive voice/visual interfaces'
      ]),
      solutions: JSON.stringify([
        'Multilingual voice-driven mobile marketplace with live APMC mandi indices',
        'Coordinated cold-storage booking and shared transport aggregation',
        'Escrow buyer protection ensuring verified settlement on delivery'
      ]),
      keyBenefits: JSON.stringify([
        '24% average direct income boost for registered farmers',
        '30% reduction in farm-to-table transit spoilage',
        'Guaranteed next-day payment settlement'
      ]),
      stats: JSON.stringify([
        { label: 'Farmers Impacted', value: '35,000+' },
        { label: 'Produce Traded', value: '82,000T' }
      ]),
      order: 2,
    },
    {
      slug: 'healthcare',
      name: 'Healthcare & Life Sciences',
      icon: 'HeartPulse',
      headline: 'Mission-Critical Digital Health Systems with Zero Downtime',
      description: 'Engineering compliant EHR systems, clinical decision support tools, OPD queuing platforms, and pharmacy inventory management built to modern ABDM and HIPAA standards.',
      challenges: JSON.stringify([
        'Siloed diagnostic reports and fragmented medical history records',
        'Severe OPD crowding and lengthy outpatient waiting intervals',
        'Complex insurance pre-authorization delays holding back discharges'
      ]),
      solutions: JSON.stringify([
        'FHIR-compliant unified longitudinal electronic health record repositories',
        'Smart patient queuing tokens with live hallway displays and mobile alerts',
        'Digital TPA insurance claims workflow with automated document vaults'
      ]),
      keyBenefits: JSON.stringify([
        '35% reduction in patient hospital discharge cycle time',
        'Zero patient medication transcription errors',
        '100% statutory data privacy and audit compliance'
      ]),
      stats: JSON.stringify([
        { label: 'Patients Managed', value: '1.2M+' },
        { label: 'Hospital Partners', value: '45+' }
      ]),
      order: 3,
    },
    {
      slug: 'retail',
      name: 'Retail & Quick Commerce',
      icon: 'ShoppingBag',
      headline: 'High-Converting Omnichannel Platforms and Real-Time Inventory',
      description: 'Architecting ultra-fast headless e-commerce flagships, micro-fulfillment warehouse logic, and personalized loyalty platforms that drive repeat lifetime customer value.',
      challenges: JSON.stringify([
        'Slow mobile checkout causing high shopping cart abandonment',
        'Inventory desynchronization between physical stores and digital shops',
        'Rising customer acquisition costs requiring higher lifetime value'
      ]),
      solutions: JSON.stringify([
        'Sub-second headless storefronts with instant 1-click checkout',
        'Real-time multi-node inventory sync with low stock auto-reorders',
        'AI-driven predictive recommendations and hyper-personalized bundles'
      ]),
      keyBenefits: JSON.stringify([
        '28% increase in mobile checkout conversion rate',
        'Elimination of overselling and stockout cancellations',
        '3.4x faster catalog search response times'
      ]),
      stats: JSON.stringify([
        { label: 'Transactions/mo', value: '$12M+' },
        { label: 'Average Cart Lift', value: '+22%' }
      ]),
      order: 4,
    },
    {
      slug: 'hospitality',
      name: 'Hospitality & Food Service',
      icon: 'Utensils',
      headline: 'Seamless Guest Experiences from Table Ordering to Cloud Kitchens',
      description: 'Empowering restaurants, luxury hotels, and cloud kitchen networks with high-speed cloud POS systems, kitchen display units, contactless QR ordering, and ingredient inventory costing.',
      challenges: JSON.stringify([
        'Kitchen order ticket delays during peak rush hours causing guest dissatisfaction',
        'High 30% commission drain from food aggregator platforms',
        'Raw material wastage and ingredient shrinkage eating margins'
      ]),
      solutions: JSON.stringify([
        'Sub-second touch POS and wireless Kitchen Display Systems (KDS)',
        'Direct guest table QR ordering with 0% commission direct payments',
        'Recipe-based automated inventory batch deduction'
      ]),
      keyBenefits: JSON.stringify([
        '14 minutes shaved off average table dining turnaround',
        '18% reduction in raw kitchen ingredient waste',
        'Direct ordering growth of over 40%'
      ]),
      stats: JSON.stringify([
        { label: 'Meals Served', value: '3.8M+' },
        { label: 'Outlets Live', value: '320+' }
      ]),
      order: 5,
    },
    {
      slug: 'education',
      name: 'Education & EdTech',
      icon: 'GraduationCap',
      headline: 'Interactive Learning Ecosystems and Institute Administration OS',
      description: 'Building modern LMS portals, student fee management, automated examination workflows, and live interactive virtual classrooms for colleges and modern academies.',
      challenges: JSON.stringify([
        'Low student engagement in passive video-based e-learning',
        'Manual fee collection and tedious paper-based report cards',
        'Complex accreditation compliance reporting'
      ]),
      solutions: JSON.stringify([
        'Gamified learning management with real-time coding labs and quizzes',
        'Automated parent fee payment reminders with instant digital receipts',
        'One-click NAAC/NIRF regulatory accreditation report generation'
      ]),
      keyBenefits: JSON.stringify([
        '45% higher course completion rates',
        '98% timely fee collection through digital channels',
        '80 hours saved per semester on administrative reporting'
      ]),
      stats: JSON.stringify([
        { label: 'Students Enrolled', value: '75,000+' },
        { label: 'Institutes Powered', value: '60+' }
      ]),
      order: 6,
    },
    {
      slug: 'finance',
      name: 'Finance & FinTech',
      icon: 'Landmark',
      headline: 'Ultra-Secure Financial Platforms, Lending Portals & Payment Rails',
      description: 'Developing high-throughput fintech platforms, automated loan origination systems (LOS), investment portfolio dashboards, and regulatory compliance engines with bank-grade encryption.',
      challenges: JSON.stringify([
        'Tedious manual KYC verification causing high loan drop-offs',
        'Security vulnerabilities and stringent RBI/PCI-DSS compliance requirements',
        'Complex reconciliation across multiple banking payment gateways'
      ]),
      solutions: JSON.stringify([
        'Instant digital video KYC and automated credit bureau scoring',
        'End-to-end encrypted microservice architecture with SOC2 controls',
        'Automated ledger reconciliation with real-time settlement APIs'
      ]),
      keyBenefits: JSON.stringify([
        'Instant loan underwriting in under 3 minutes',
        'Zero security breaches and 100% compliance record',
        'Seamless multi-bank payment routing'
      ]),
      stats: JSON.stringify([
        { label: 'Loan Volume', value: '$80M+' },
        { label: 'Verification Speed', value: '180 sec' }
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
  console.log(`Seeded ${industriesData.length} industries.`);

  // 5. Seed Portfolio Case Studies
  const projectsData = [
    {
      slug: 'aurora-luxury-realty',
      title: 'Aurora Spatial Realty — 3D Luxury Real Estate Platform',
      clientName: 'Aurora Horizon Properties',
      category: 'PropTech & Spatial UI',
      industry: 'Real Estate',
      description: 'A cutting-edge WebGL-powered spatial real estate platform engineered for ultra-luxury residential towers in South Mumbai and Dubai, featuring real-time sunlight simulations and interactive 3D floor navigation.',
      challenge: 'High-net-worth buyers living overseas struggled to understand spatial layouts and views from unfinished high-rise penthouses, leading to protracted sales cycles exceeding 9 months.',
      solution: 'We engineered a WebGL 3D architectural viewer within a Next.js spatial interface, giving buyers the ability to inspect floor plans, observe realistic day/night lighting at varying altitudes, and book units directly with bank escrow.',
      results: JSON.stringify([
        '$42M in off-plan luxury penthouses booked in first 60 days',
        'Average customer engagement time increased from 1.5 min to 9.2 min',
        'Won 2 International Property Web Design awards'
      ]),
      techStack: JSON.stringify(['Next.js', 'Three.js', 'Tailwind CSS', 'PostgreSQL', 'Stripe']),
      liveUrl: 'https://adimire.com/portfolio/aurora-luxury-realty',
      isFeatured: true,
      order: 1,
    },
    {
      slug: 'krishi-direct-agri-network',
      title: 'KrishiDirect — Pan-Regional Farm-to-Enterprise Marketplace',
      clientName: 'AgroVanguard Producers Ltd.',
      category: 'AgriTech Platform',
      industry: 'Agriculture',
      description: 'A mobile-first agricultural procurement platform enabling 20,000+ smallholder farmers to negotiate fair market prices directly with nationwide supermarket chains and food processors.',
      challenge: 'Traditional agricultural supply chains lost up to 35% produce in transit, while farmers received less than 40% of the terminal consumer rupee due to multi-layered mandi cartels.',
      solution: 'Constructed an offline-first mobile progressive application with speech-to-text produce listings, combined with an automated bulk buyer escrow settlement framework and shared truck haulage scheduling.',
      results: JSON.stringify([
        '28% net income improvement across 20,000 onboarded farming families',
        'Over 45,000 metric tons of fresh produce traded seamlessly',
        'Truckload utilization increased by 44% with shared aggregation routes'
      ]),
      techStack: JSON.stringify(['React Native', 'Node.js', 'PostgreSQL', 'Redis', 'Twilio Voice']),
      liveUrl: 'https://adimire.com/portfolio/krishi-direct-agri-network',
      isFeatured: true,
      order: 2,
    },
    {
      slug: 'apex-health-hospital-os',
      title: 'Apex Hospital OS — Multi-Facility Clinical Operating System',
      clientName: 'Apex Healthcare Consortium',
      category: 'HealthTech Enterprise',
      industry: 'Healthcare',
      description: 'Full digital transformation of a 4-hospital network with 1,200 beds, unifying doctor scheduling, ICU telemetry, pharmacy stock dispatch, and paperless ABDM insurance claims.',
      challenge: 'Fragmented legacy software caused frequent medication communication delays, 4-hour patient discharge queues, and severe pharmacy stockout incidents.',
      solution: 'Engineered a modern microservice-backed Hospital OS with HL7/FHIR compliance, real-time tablet bedside notes, and automated TPA insurance authorization workflows.',
      results: JSON.stringify([
        'Discharge process compressed from 4.2 hours down to 48 minutes',
        'Pharmacy stock discrepancies reduced by 99.2%',
        '100% compliance with national digital health mission standards'
      ]),
      techStack: JSON.stringify(['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker']),
      liveUrl: 'https://adimire.com/portfolio/apex-health-hospital-os',
      isFeatured: true,
      order: 3,
    },
    {
      slug: 'lumina-retail-flagship',
      title: 'Lumina Home — Headless Spatial E-Commerce Flagship',
      clientName: 'Lumina Living Furnishings',
      category: 'E-commerce & WebGL',
      industry: 'Retail',
      description: 'A headless e-commerce store with integrated WebGL AR room visualization, instant checkout, and real-time inventory sync across 14 brick-and-mortar showrooms.',
      challenge: 'High return rates on oversized furniture items because buyers could not accurately gauge scale and material textures in their residential living rooms.',
      solution: 'Developed a WebGL 3D model configurator allowing customers to preview fabrics and customize wooden finishes, combined with an Apple QuickLook AR preview directly on mobile browsers.',
      results: JSON.stringify([
        'Product return rates decreased by 34%',
        'Conversion rate increased by 2.4x compared to legacy Shopify theme',
        'Sub-800ms page load speeds across all global regions'
      ]),
      techStack: JSON.stringify(['Next.js', 'Three.js', 'Shopify Storefront API', 'Tailwind CSS']),
      liveUrl: 'https://adimire.com/portfolio/lumina-retail-flagship',
      isFeatured: true,
      order: 4,
    },
    {
      slug: 'velox-fintech-lending',
      title: 'Velox Capital — Instant SME Working Capital Platform',
      clientName: 'Velox Financial Solutions',
      category: 'FinTech Platform',
      industry: 'Finance',
      description: 'An AI-powered digital lending portal providing small and medium businesses with working capital approvals in under 180 seconds using GST and banking statement analysis.',
      challenge: 'Manual SME loan underwriting took 12 to 14 days, causing over 60% of time-sensitive business borrowers to drop out of the loan application funnel.',
      solution: 'Engineered a automated loan origination system that parses PDF bank statements and GST filings with OCR algorithms to generate instant credit offers.',
      results: JSON.stringify([
        '$85M in working capital disbursed within first 12 months',
        'Zero fraudulent identity applications due to video KYC checks',
        'Underwriting turnaround time slashed from 14 days to 3 minutes'
      ]),
      techStack: JSON.stringify(['Next.js', 'Python FastAPI', 'PostgreSQL', 'Docker', 'AWS KMS']),
      liveUrl: 'https://adimire.com/portfolio/velox-fintech-lending',
      isFeatured: false,
      order: 5,
    },
    {
      slug: 'clouddine-pos-ecosystem',
      title: 'CloudDine — Cloud POS & Digital Ordering Network',
      clientName: 'Epicurean Restaurant Group',
      category: 'FoodTech & POS',
      industry: 'Hospitality',
      description: 'A multi-outlet restaurant management ecosystem serving 45 dining venues with table QR ordering, lightning-fast KDS kitchen ticket routing, and unified menu management.',
      challenge: 'Waitstaff shortages during weekend rush hours led to 20-minute table ordering wait times and lost high-margin drink and dessert upsells.',
      solution: 'Deployed self-service QR table menus with live kitchen display sync, automatic table billing, and automated UPI split payments directly at the table.',
      results: JSON.stringify([
        'Average guest check size increased by 19% via automated visual upselling',
        'Kitchen order preparation speed accelerated by 26%',
        'Saved an average of 42 labor hours per restaurant per month'
      ]),
      techStack: JSON.stringify(['React', 'Node.js', 'WebSockets', 'PostgreSQL', 'Electron']),
      liveUrl: 'https://adimire.com/portfolio/clouddine-pos-ecosystem',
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
  console.log(`Seeded ${projectsData.length} portfolio case studies.`);

  // 6. Seed Blog Posts
  const blogsData = [
    {
      slug: 'the-rise-of-spatial-ui-in-enterprise-software',
      title: 'The Rise of Spatial UI: Why Enterprise Software is Abandoning Flat Design',
      excerpt: 'How spatial computing depth, layered glassmorphism, and 3D micro-interactions are transforming complex enterprise workflows into intuitive, cognitive-friendly interfaces.',
      content: `Enterprise software has long been plagued by dense tables, claustrophobic dashboards, and cognitive exhaustion. For over a decade, flat design stripped interfaces of depth cues, requiring users to decode visual hierarchies purely through typography and borders.

Today, inspired by spatial computing paradigms pioneered by Apple VisionOS and leading-edge web technologies like WebGL and Three.js, software architecture is undergoing a quiet revolution: **Spatial UI**.

### 1. Depth as an Information Hierarchy
In traditional flat dashboards, 20 different widgets compete for equal visual prominence. Spatial interfaces introduce a Z-axis:
- Primary operational focus sits on elevated, luminous glass layers.
- Background telemetry resides on recessed, dark navy surfaces.
- Ambient illumination and soft dynamic shadows convey state changes naturally without jarring popups.

### 2. Micro-Interactions that Signal System State
When an enterprise operator interacts with a financial ledger or a hospital bed tracking node, subtle haptic-like visual resistance, glowing border reactions, and physics-based card movements confirm receipt of input before server roundtrips complete.

### 3. Spatial Software at Adimire Ent
At Adimire, we do not view 3D as a decorative gimmick. Whether engineering our **PropSpace Real Estate Suite** or our **MedPulse Hospital OS**, spatial depth helps operators process hundreds of data points simultaneously with zero visual fatigue.`,
      coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      author: 'Sameer Joshi, Head of Creative Tech',
      readTime: '6 min read',
      tags: JSON.stringify(['Spatial UI', 'Design Systems', 'Three.js', 'Enterprise UX']),
      category: 'Design & UX',
      isPublished: true,
      publishedAt: new Date(),
    },
    {
      slug: 'architecting-modular-monoliths-for-fast-growing-platforms',
      title: 'Why the Modular Monolith Beats Microservices for Early Stage Enterprise Software',
      excerpt: 'A pragmatic architectural analysis of why starting with a clean modular monolith accelerates time-to-market, simplifies transactional integrity, and lowers cloud bills.',
      content: `The tech industry has spent the last 8 years over-engineering solutions. Teams with 5 developers routinely attempt to build 20 independent microservices connected by Kafka, only to find themselves drowning in distributed transaction failures, network latency, and sky-high AWS bills.

At Adimire Ent, our engineering doctrine advocates for **The Modular Monolith First**.

### What is a True Modular Monolith?
A modular monolith is NOT spaghetti code. It is an architecture where:
1. Each business domain (e.g., Billing, Inventory, Authentication) has strict boundary isolation.
2. Inter-module communication occurs via defined TypeScript interfaces and domain services, not direct internal table queries.
3. Code resides in a single, high-velocity repository sharing a unified database schema.

### The Concrete Advantages
- **Instant Local Development**: A new engineer can run the entire platform locally in 30 seconds with a single command.
- **ACID Transactions by Default**: No need for two-phase commit sagas when creating an invoice and updating stock.
- **Zero Network Serialization Overhead**: In-process function calls execute in microseconds.
- **Effortless Future Extraction**: When a single module (such as video transcoding or OCR extraction) reaches genuine high scale, its strict boundaries make extracting it into a separate microservice straightforward and low-risk.`,
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      author: 'Vikram Deshmukh, Chief Architect',
      readTime: '8 min read',
      tags: JSON.stringify(['Architecture', 'Node.js', 'Prisma', 'Microservices', 'PostgreSQL']),
      category: 'Engineering',
      isPublished: true,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      slug: 'agritech-digitization-challenges-indian-farming',
      title: 'Digitizing the Farmgate: Overcoming Logistics and Trust Hurdles in Agritech',
      excerpt: 'Lessons learned building KisanSetu: How voice-first interfaces, transparent mandi indexing, and escrow settlement are finally bridging the rural-urban technology gap.',
      content: `India's agriculture represents over 18% of GDP and employs nearly half the national workforce, yet rural farmers continue to face crippling price opacity at traditional APMC mandis.

When we engineered **Adimire KisanSetu**, we realized that standard Silicon Valley mobile UI patterns fail completely in rural field environments.

### Lesson 1: Voice and Dialect Over Complex Forms
A farmer examining crops under the midday sun cannot navigate a 6-step text form. KisanSetu incorporates regional voice transcription so a farmer can simply speak: *"I have 4 tons of grade-A onions harvesting this Friday in Nashik,"* and the system automatically structures the listing.

### Lesson 2: Trust is Built on Guaranteed Escrow
Farmers have been burned for generations by middlemen promising payments that take months to arrive. By integrating instant institutional buyer escrow accounts, the farmer receives guaranteed bank transfer notification the instant produce weight is verified at the pickup truck.

### The Future of Rural Digital Commerce
Technology will only succeed in agriculture when it respects field realities and provides tangible financial improvements within the very first transaction cycle.`,
      coverImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
      author: 'Ananya Patil, Agritech Product Lead',
      readTime: '5 min read',
      tags: JSON.stringify(['AgriTech', 'Rural Economy', 'Mobile UX', 'Supply Chain']),
      category: 'Industry Insights',
      isPublished: true,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      slug: 'ai-agents-vs-chatbots-the-next-decade-of-automation',
      title: 'Beyond Chatbots: How Autonomous AI Agents Execute Real Business Operations',
      excerpt: 'Static chatbots answered FAQ questions. Next-gen autonomous AI agents parse invoices, negotiate vendor delivery timelines, and update ERP ledgers without human intervention.',
      content: `The era of the simple FAQ chatbot is dead. Businesses no longer want conversational widgets that regurgitate canned responses. What modern enterprises need are **action-oriented AI agents** capable of reading unformatted inputs, making probabilistic decisions, and executing API calls across legacy systems.

### Anatomy of an Autonomous Agent
An intelligent agent consists of four core building blocks:
1. **Perception**: Extracting intent from unstructured emails, WhatsApp voice notes, or scanned bills.
2. **Context Engine (RAG)**: Grounding decisions on private company databases and historic pricing agreements.
3. **Reasoning & Tool Selection**: Determining which specific API (e.g. create PO, verify tax ID, send approval prompt) to trigger.
4. **Safety Guardrails**: Human-in-the-loop triggers whenever transaction values exceed predefined risk thresholds.

At Adimire, our AI solutions division is already deploying these autonomous workflows across healthcare scheduling, real estate lead triage, and supply chain re-ordering.`,
      coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
      author: 'Rohan Sen, AI Research Lead',
      readTime: '7 min read',
      tags: JSON.stringify(['Artificial Intelligence', 'LLM Agents', 'Automation', 'Enterprise AI']),
      category: 'AI & Automation',
      isPublished: true,
      publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    },
  ];

  for (const b of blogsData) {
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: b,
      create: b,
    });
  }
  console.log(`Seeded ${blogsData.length} blog posts.`);

  // 7. Seed Career Openings
  const careersData = [
    {
      slug: 'senior-full-stack-engineer',
      title: 'Senior Full-Stack Engineer (Next.js & Node.js)',
      department: 'Engineering',
      location: 'Pune, India / Hybrid / Remote',
      type: 'FULL_TIME',
      experience: '4–7 Years',
      description: 'We are seeking an exceptional Senior Full-Stack Engineer to lead the architecture and development of our flagship software products (PropSpace, KisanSetu, MedPulse). You will work directly with our leadership to build scalable, spatial web platforms.',
      requirements: JSON.stringify([
        'Deep mastery of Next.js 14/15, TypeScript, React Server Components, and Tailwind CSS',
        'Strong backend experience with Node.js, Prisma, PostgreSQL, and Redis caching',
        'Proven track record of designing high-scale REST & GraphQL APIs with clean architectural patterns',
        'Familiarity with WebGL, Three.js, or complex Framer Motion animation physics is a strong plus',
        'Passionate about writing clean, self-documenting code with comprehensive automated tests'
      ]),
      responsibilities: JSON.stringify([
        'Architect end-to-end features for core enterprise products and high-profile client applications',
        'Optimize database queries, indexing, and edge caching for sub-second global response times',
        'Mentor junior developers and participate in thorough peer code reviews',
        'Collaborate with UI/UX designers to translate Figma spatial concepts into pixel-perfect code'
      ]),
      perks: JSON.stringify([
        'Competitive salary with generous performance bonuses and equity options',
        'Top-of-the-line Apple Silicon MacBook Pro hardware setup',
        'Flexible hybrid or remote work arrangements',
        'Annual learning stipend for conferences, courses, and certifications',
        'Comprehensive health insurance for you and your dependents'
      ]),
      isActive: true,
    },
    {
      slug: 'spatial-ui-ux-designer',
      title: 'Senior Spatial UI/UX & Product Designer',
      department: 'Design & Creative',
      location: 'Pune, India / Hybrid',
      type: 'FULL_TIME',
      experience: '3–6 Years',
      description: 'Design the future of spatial computing and digital enterprise interfaces. You will craft layered glassmorphic design systems, 3D interaction physics, and world-class product experiences for our global clientele.',
      requirements: JSON.stringify([
        'Extensive portfolio demonstrating mastery of modern digital interfaces (Linear, Apple, Vercel aesthetic)',
        'Expertise in Figma design systems, auto-layout, variables, and interactive component prototyping',
        'Understanding of 3D design tools (Blender, Spline) and how 3D translates into WebGL/Three.js',
        'Strong grasp of visual hierarchy, typography, dark mode ergonomics, and micro-interactions',
        'Ability to communicate design rationales clearly to engineers and executive stakeholders'
      ]),
      responsibilities: JSON.stringify([
        'Own the visual language and design system tokens for Adimire Ent and its flagship software products',
        'Produce interactive prototypes that showcase realistic gesture physics and spatial depth',
        'Conduct usability sessions and iterate rapidly based on qualitative user feedback',
        'Work hand-in-hand with frontend developers to ensure 100% design fidelity in production'
      ]),
      perks: JSON.stringify([
        'Competitive compensation package with design innovation incentives',
        'High-end 4K Studio Display and Apple hardware',
        'Collaborative, ego-free design culture that celebrates creative risks',
        'Generous paid time off and annual design retreats'
      ]),
      isActive: true,
    },
    {
      slug: 'ai-ml-solutions-engineer',
      title: 'AI/ML Solutions & Agentic Systems Engineer',
      department: 'AI & Data Science',
      location: 'Pune, India / Remote',
      type: 'FULL_TIME',
      experience: '3–5 Years',
      description: 'Build autonomous AI agents, enterprise RAG pipelines, and predictive machine learning models integrated directly into our commercial software suites.',
      requirements: JSON.stringify([
        'Strong proficiency with Python, LangChain/LlamaIndex, OpenAI/Anthropic/Gemini APIs, and HuggingFace',
        'Hands-on experience deploying vector databases (Pinecone, Qdrant, pgvector) with optimized embeddings',
        'Solid background in fine-tuning open-source LLMs and setting up robust evaluation guardrails',
        'Experience building production REST APIs with FastAPI and containerizing with Docker',
        'Understanding of enterprise data security, PII redaction, and compliance frameworks'
      ]),
      responsibilities: JSON.stringify([
        'Design and deploy intelligent LLM agents capable of autonomous multi-step tool execution',
        'Implement low-latency document extraction and OCR pipelines for healthcare and banking clients',
        'Benchmark and optimize model inference costs, latency, and hallucination rates',
        'Collaborate with software teams to integrate AI capabilities seamlessly into web and mobile apps'
      ]),
      perks: JSON.stringify([
        'Attractive compensation with cloud GPU computing allowances for personal research',
        'Direct involvement in cutting-edge enterprise AI deployments',
        'Support for publishing technical papers and speaking at major AI conferences'
      ]),
      isActive: true,
    },
    {
      slug: 'frontend-developer-intern',
      title: 'Frontend Developer Intern (React & Next.js)',
      department: 'Engineering (Internship)',
      location: 'Pune, India / On-Site or Hybrid',
      type: 'INTERNSHIP',
      experience: '0–1 Year / Freshers Welcome',
      description: 'A paid 6-month intensive internship for passionate emerging developers eager to master Next.js, TypeScript, Tailwind CSS, and modern interactive animation under the mentorship of senior engineers. High probability of PPO (Pre-Placement Offer).',
      requirements: JSON.stringify([
        'Solid foundational knowledge of HTML, modern JavaScript (ES6+), CSS, and React basics',
        'Familiarity with Git and GitHub collaborative workflows',
        'Enthusiasm for building visually polished, responsive web interfaces',
        'Curiosity to learn Next.js App Router, Tailwind CSS, and Framer Motion',
        'Strong problem-solving attitude and eagerness to receive constructive feedback'
      ]),
      responsibilities: JSON.stringify([
        'Assist in building modular UI components for client websites and internal products',
        'Implement responsive mobile layouts and cross-browser bug fixes',
        'Write clean, well-commented code following team style guidelines',
        'Participate in daily standups and sprint planning sessions'
      ]),
      perks: JSON.stringify([
        'Generous monthly stipend (₹25,000 – ₹35,000 / month)',
        'Direct 1-on-1 mentorship from senior tech leads',
        'Fast-track full-time employment conversion upon internship completion',
        'Free team lunches, snacks, and collaborative workspace perks'
      ]),
      isActive: true,
    },
    {
      slug: 'devops-cloud-engineer',
      title: 'DevOps & Cloud Infrastructure Engineer',
      department: 'Infrastructure',
      location: 'Pune, India / Remote',
      type: 'FULL_TIME',
      experience: '3–5 Years',
      description: 'Manage our multi-cloud Kubernetes clusters, automated CI/CD pipelines, and zero-trust infrastructure security across AWS and GCP environments.',
      requirements: JSON.stringify([
        'Proficiency in Terraform for Infrastructure as Code (IaC)',
        'Production experience managing Kubernetes (EKS/GKE), Helm charts, and ingress controllers',
        'Hands-on expertise with GitHub Actions, Docker, and zero-downtime deployment strategies',
        'Experience configuring Prometheus, Grafana, Loki, and automated alerting systems',
        'Knowledge of database replication, automated backup policies, and disaster recovery'
      ]),
      responsibilities: JSON.stringify([
        'Maintain 99.95%+ uptime across all client applications and internal software platforms',
        'Automate container build, test, and release pipelines for instant developer shipping velocity',
        'Audit cloud resource utilization and execute ongoing infrastructure cost optimizations',
        'Implement security compliance controls and participate in routine penetration testing audits'
      ]),
      perks: JSON.stringify([
        'Competitive salary and on-call compensation premiums',
        'Top-tier Apple hardware and home office ergonomics budget',
        'Complete certification sponsorship (AWS Solutions Architect, CKA, etc.)'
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
  console.log(`Seeded ${careersData.length} career openings.`);

  // 8. Seed Sample Leads (To ensure Admin Lead Management is fully testable immediately)
  const leadsData = [
    {
      fullName: 'Vikram Singhania',
      email: 'vikram@singhaniagroup.com',
      phone: '+91 98220 12345',
      company: 'Singhania Real Estate Developers',
      service: 'Custom Software Development',
      budget: '$15,000 - $30,000',
      message: 'We are launching three township residential towers in Pune and need an interactive 3D spatial booking platform and CRM for our 120-agent network.',
      status: 'IN_DISCUSSION',
      assignedTo: 'Sameer Joshi',
      notes: 'Initial discovery call completed on Nov 8. Client requested customized demo of PropSpace with virtual 3D floor plans.',
    },
    {
      fullName: 'Dr. Radhika Nair',
      email: 'rnair@metrocarehospitals.org',
      phone: '+91 94470 56789',
      company: 'MetroCare Multi-Speciality Hospitals',
      service: 'AI Solutions',
      budget: '$25,000 - $50,000',
      message: 'Looking to replace our legacy hospital software across 2 locations (600 beds total). Need modern OPD appointment queuing, EHR records, and ABDM compliance.',
      status: 'PROPOSAL_SENT',
      assignedTo: 'Vikram Deshmukh',
      notes: 'Sent detailed RFP response and security compliance package on Nov 6. Follow-up meeting scheduled for Thursday.',
    },
    {
      fullName: 'Kishore Bhende',
      email: 'kishore@maharashtraagri.co',
      phone: '+91 98901 23456',
      company: 'Kisan Samruddhi Producer Co.',
      service: 'Mobile Application Development',
      budget: '$10,000 - $20,000',
      message: 'We represent 8,500 onion and soybean farmers across Maharashtra. We need a direct marketplace app with regional Marathi voice search and mandi price alerts.',
      status: 'NEW',
      assignedTo: null,
      notes: 'High priority lead. Requires immediate phone follow-up within 24 hours.',
    },
    {
      fullName: 'Elena Rostova',
      email: 'elena@veloxfin.io',
      phone: '+44 20 7946 0912',
      company: 'Velox Global FinTech',
      service: 'Cloud Computing',
      budget: '$30,000 - $60,000',
      message: 'Migrating our UK microservices to automated Kubernetes with SOC2 compliance. Require DevOps architectural guidance and CI/CD automation.',
      status: 'WON',
      assignedTo: 'Vikram Deshmukh',
      notes: 'Contract signed! Onboarding phase initiated with kickoff sprint planned next Monday.',
    },
  ];

  for (const l of leadsData) {
    const createdLead = await prisma.lead.create({
      data: {
        ...l,
        activities: {
          create: [
            {
              action: 'Lead Created',
              notes: 'Lead captured through online project inquiry form.',
              performedBy: 'System',
            },
            {
              action: 'Status Updated',
              notes: `Lead updated to status: ${l.status}`,
              performedBy: 'System',
            },
          ],
        },
      },
    });
  }
  console.log(`Seeded ${leadsData.length} leads.`);

  // 9. Seed Sample Demo Requests
  const demosData = [
    {
      fullName: 'Arjun Mehta',
      email: 'arjun@mehtarealty.com',
      phone: '+91 98200 44556',
      company: 'Mehta Skyline Builders',
      product: 'Adimire PropSpace™',
      teamSize: '25-50 users',
      preferredDate: '2026-11-15',
      message: 'Interested in the 3D unit selector and WhatsApp automated payment reminders for our upcoming luxury township.',
      status: 'CONFIRMED',
      notes: 'Demo booked on Google Meet. Calendar invite sent.',
    },
    {
      fullName: 'Pooja Iyer',
      email: 'pooja.iyer@sanjivanicare.in',
      phone: '+91 97654 33221',
      company: 'Sanjivani Life Sciences',
      product: 'Adimire MedPulse™ EHR',
      teamSize: '100+ users',
      preferredDate: '2026-11-18',
      message: 'Need a demo for our medical superintendents focusing on the emergency ICU bed transfer workflow.',
      status: 'PENDING',
      notes: 'Waiting for client to confirm available time slot.',
    },
    {
      fullName: 'Dinesh Sawant',
      email: 'dinesh@krishicoop.org',
      phone: '+91 94220 88990',
      company: 'Sahyadri Agri Federation',
      product: 'Adimire KisanSetu™',
      teamSize: '50-100 users',
      preferredDate: '2026-11-20',
      message: 'Requesting walk-through of the bulk buyer escrow payment module and cold storage logistics tracking.',
      status: 'PENDING',
      notes: 'Inquiry received through product page CTA.',
    },
  ];

  for (const d of demosData) {
    await prisma.demoRequest.create({
      data: d,
    });
  }
  console.log(`Seeded ${demosData.length} demo requests.`);

  // 10. Seed Site Settings
  const settingsData = [
    { key: 'site_title', value: 'Adimire Ent — Next-Generation Digital Experience & IT Solutions' },
    { key: 'site_tagline', value: 'Engineering the Future of Digital Business' },
    { key: 'contact_email', value: 'hrd@adimire.com' },
    { key: 'contact_phone', value: '+91 9766188988 / +91 9975960000' },
    { key: 'office_address', value: 'Office No. 201, Navale Icon, Near Navale Bridge, Narhe, Pune – 411041' },
    { key: 'website_url', value: 'https://www.adimire.com' },
    { key: 'meta_description', value: 'Adimire Ent is a world-class IT services, software products, and digital transformation company building spatial web experiences, enterprise software, and scalable platforms.' },
    { key: 'announcement_banner', value: '🚀 Introducing PropSpace™ & KisanSetu™ — Next-generation spatial platforms for real estate and agriculture.' },
  ];

  for (const st of settingsData) {
    await prisma.siteSetting.upsert({
      where: { key: st.key },
      update: st,
      create: st,
    });
  }
  console.log(`Seeded ${settingsData.length} site settings.`);

  console.log('--- Database Seeding Completed Successfully! ---');
}

main()
  .catch((e) => {
    console.error('Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
