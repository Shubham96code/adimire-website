'use client';

import React from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Palette,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Zap,
} from 'lucide-react';

export interface ServiceItem {
  title: string;
  slug: string;
  tag: string;
  shortDesc: string;
  benefit: string;
  tech: string[];
  icon: any;
  featured?: boolean;
  deliverables?: string[];
  features?: string[];
}

export const servicesData: ServiceItem[] = [
  {
    title: 'Custom Software Development',
    slug: 'custom-software-development',
    tag: 'Flagship Engineering',
    shortDesc:
      'Tailored enterprise software, distributed architectures, and mission-critical backends built to solve high-complexity business challenges.',
    benefit: 'Eliminates vendor lock-in & scales to millions of concurrent operations',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'TypeScript', 'Docker'],
    icon: Code2,
    featured: true,
    features: [
      'Next.js App Router Architecture with Server Components',
      'Modular Microservices & Domain-Driven Design (DDD)',
      'Sub-100ms database query response benchmarks',
      'Automated CI/CD test automation & zero-downtime deployment',
    ],
    deliverables: [
      'Production-ready code repository with full ownership',
      'Architecture documentation & OpenAPI specification',
      'Automated integration test suites',
      'Quarterly engineering roadmap',
    ],
  },
  {
    title: 'Website Development',
    slug: 'website-development',
    tag: 'Digital Experience',
    shortDesc:
      'High-performance corporate websites and digital flagships with sub-second page speeds and flawless SEO indexing.',
    benefit: 'Sub-second Core Web Vitals & 3x higher conversion velocity',
    tech: ['Next.js App Router', 'Tailwind CSS', 'Vercel Edge'],
    icon: Globe,
    features: [
      'Sub-second Core Web Vitals optimization',
      'Edge CDN server rendering & global caching',
      'Dynamic headless CMS integration',
      'Semantic HTML with WCAG AA accessibility',
    ],
    deliverables: [
      'High-converting responsive digital flagship',
      'SEO metadata & Schema.org structured data',
      'Design tokens & component library',
    ],
  },
  {
    title: 'Mobile Application Development',
    slug: 'mobile-app-development',
    tag: 'Native & Cross-Platform',
    shortDesc:
      'Fluid iOS and Android apps engineered with React Native and Flutter, featuring offline sync and native hardware acceleration.',
    benefit: 'Single codebase with 60fps native mobile performance',
    tech: ['React Native', 'Flutter', 'SQLite', 'Push APIs'],
    icon: Smartphone,
    features: [
      'Offline-first data sync with local SQLite caching',
      'Biometric authentication & hardware encryption',
      '60fps native gesture physics and animations',
      'Automated App Store & Google Play build deployment',
    ],
    deliverables: [
      'Signed production iOS & Android binaries',
      'Mobile API documentation',
      'App Store review submission support',
    ],
  },
  {
    title: 'AI & Automation',
    slug: 'ai-solutions',
    tag: 'Intelligent Systems',
    shortDesc:
      'Autonomous agentic workflows, custom LLM fine-tuning, and robotic process automation that eliminate manual business overhead.',
    benefit: 'Automates 70%+ of repetitive data processing tasks',
    tech: ['Python', 'LangChain', 'OpenAI API', 'Vector DBs'],
    icon: Cpu,
    features: [
      'Autonomous multi-agent task execution pipelines',
      'Retrieval-Augmented Generation (RAG) on private enterprise datasets',
      'Automated OCR document extraction & classification',
      'Real-time streaming inference with telemetry',
    ],
    deliverables: [
      'Private vector embeddings database & model endpoints',
      'Agentic workflow configuration scripts',
      'Accuracy evaluation benchmarks',
    ],
  },
  {
    title: 'Cloud Computing & DevOps',
    slug: 'cloud-computing',
    tag: 'Infrastructure',
    shortDesc:
      'Resilient multi-cloud architectures, Kubernetes orchestration, and automated CI/CD pipelines with zero downtime deployments.',
    benefit: '99.99% uptime guarantee with automated disaster recovery',
    tech: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions'],
    icon: Cloud,
    features: [
      'Kubernetes multi-zone cluster provisioning',
      'Infrastructure as Code (IaC) with Terraform',
      'Automated blue-green and canary deployments',
      '24/7 Prometheus & Grafana alerting telemetry',
    ],
    deliverables: [
      'Terraform IaC scripts',
      'CI/CD pipeline configuration',
      'Disaster recovery playbook',
    ],
  },
  {
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    tag: 'Design Systems',
    shortDesc:
      'High-end design systems, spatial glass aesthetics, and user journey optimization crafted in Figma for fast development velocity.',
    benefit: 'Reduces user onboarding drop-off by up to 40%',
    tech: ['Figma Tokens', 'Design Systems', 'Micro-Interactions'],
    icon: Palette,
    features: [
      'Comprehensive design system tokens in Figma',
      'Interactive micro-interactions and spring animations',
      'End-to-end user journey mapping and UX audit',
      'Automated token exports for Tailwind CSS',
    ],
    deliverables: [
      'Complete Figma design file & component library',
      'High-fidelity interactive prototype',
      'UX research synthesis report',
    ],
  },
  {
    title: 'E-commerce Development',
    slug: 'ecommerce-development',
    tag: 'Digital Commerce',
    shortDesc:
      'Headless digital commerce storefronts, custom checkout funnels, and multi-vendor marketplace architectures.',
    benefit: 'Lightning checkout & multi-currency payment reconciliation',
    tech: ['Shopify Plus', 'Next.js Commerce', 'Stripe API'],
    icon: ShoppingBag,
    features: [
      'Sub-second headless checkout funnels',
      'Multi-currency & localized tax reconciliation',
      'Automated inventory sync across multiple warehouses',
      'Abandoned cart recovery automations',
    ],
    deliverables: [
      'Turnkey headless storefront',
      'Payment gateway escrow integrations',
      'Order fulfillment webhook pipelines',
    ],
  },
  {
    title: 'Digital Transformation',
    slug: 'digital-marketing',
    tag: 'Enterprise Modernization',
    shortDesc:
      'Comprehensive technological modernization, legacy monolith migration, and agile engineering culture enablement.',
    benefit: 'Future-proofs business systems against technical debt',
    tech: ['Microservices', 'API Gateways', 'Cloud Migration'],
    icon: Sparkles,
    features: [
      'Legacy system strangler fig migration strategy',
      'API gateway orchestration & security policies',
      'Automated ETL data warehouse migration',
      'Executive dashboard and KPI automation',
    ],
    deliverables: [
      'Cloud migration roadmap',
      'Phased transition timeline',
      'Legacy decommission audit',
    ],
  },
];

interface ServicesShowcaseProps {
  onOpenServiceModal?: (service: ServiceItem) => void;
  onSelectServiceForContact?: (serviceName: string) => void;
}

export default function ServicesShowcase({
  onOpenServiceModal,
  onSelectServiceForContact,
}: ServicesShowcaseProps) {
  const flagship = servicesData[0];
  const remainingServices = servicesData.slice(1);

  const handleOpenModal = (service: ServiceItem, e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenServiceModal) {
      onOpenServiceModal(service);
    }
  };

  const handleInquire = (serviceName: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectServiceForContact) {
      onSelectServiceForContact(serviceName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Asymmetric Flagship Service Spotlight */}
      <div className="lg:col-span-5 editorial-card p-8 sm:p-10 bg-brand-dark text-white relative overflow-hidden flex flex-col justify-between min-h-[580px] shadow-dark-float border-white/10">
        {/* Ambient glow */}
        <div className="ambient-glow-orange w-56 h-56 -top-10 -right-10 opacity-40" />

        <div className="relative space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-accent-orange bg-accent-orange/15 border border-accent-orange/30">
              <Code2 className="w-3.5 h-3.5" />
              {flagship.tag}
            </span>
            <span className="text-xs font-mono text-text-light-muted">Service 01 / 08</span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {flagship.title}
            </h3>
            <p className="text-sm text-text-light-muted mt-3 leading-relaxed">
              {flagship.shortDesc}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
              Strategic Business Benefit
            </div>
            <div className="flex items-start gap-2 text-xs text-white">
              <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
              <span>{flagship.benefit}</span>
            </div>
          </div>

          {/* Interactive Code Mockup */}
          <div className="p-4 rounded-xl bg-black/50 border border-white/5 font-mono text-[11px] space-y-1 text-text-light-muted">
            <div className="text-white/40 text-[10px] pb-1 border-b border-white/5 flex items-center justify-between">
              <span>ARCHITECTURAL SPECIFICATION</span>
              <span className="text-emerald-400">STABLE</span>
            </div>
            <p><span className="text-accent-orange">const</span> app = <span className="text-accent-amber">new</span> EnterprisePlatform();</p>
            <p>app.<span className="text-blue-400">enableDistributedClustering</span>();</p>
            <p>app.<span className="text-blue-400">enforceSubSecondLatency</span>();</p>
          </div>

          {/* Technology tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {flagship.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.06] text-white/80 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
          <button
            onClick={(e) => handleOpenModal(flagship, e)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-accent-orange text-white hover:bg-accent-orange-hover shadow-orange-soft transition-all"
          >
            Explore Blueprint
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-mono text-text-light-muted">24/7 SLA Backed</span>
        </div>
      </div>

      {/* Right Column: Asymmetric Editorial Grid for the Remaining 7 Services */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {remainingServices.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.slug}
              onClick={(e) => handleOpenModal(service, e)}
              className="editorial-card p-6 bg-white hover:border-accent-orange/40 flex flex-col justify-between group transition-all cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-background border border-black/[0.06] flex items-center justify-center text-brand-dark group-hover:text-accent-orange group-hover:bg-accent-peach transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                    0{index + 2}
                  </span>
                </div>

                <div className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold mb-1">
                  {service.tag}
                </div>
                <h4 className="text-base font-bold text-brand-dark group-hover:text-accent-orange transition-colors">
                  {service.title}
                </h4>
                <p className="text-xs text-text-muted mt-2 line-clamp-2 leading-relaxed">
                  {service.shortDesc}
                </p>

                <div className="mt-4 pt-3 border-t border-black/[0.04]">
                  <div className="text-[11px] text-text-primary font-medium flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{service.benefit}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-semibold text-brand-dark group-hover:text-accent-orange mt-2">
                <span>View Engineering Specs</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
