'use client';

import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import {
  Layers,
  Cpu,
  Database,
  Shield,
  Server,
  Cloud,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  Globe,
  Radio,
  Workflow,
  Share2
} from 'lucide-react';

interface Tier {
  id: string;
  number: string;
  name: string;
  badge: string;
  description: string;
  technologies: string[];
  components: {
    title: string;
    description: string;
    highlight: string;
  }[];
}

const tiers: Tier[] = [
  {
    id: 'presentation',
    number: '01',
    name: 'Presentation & Client Layer',
    badge: 'Edge-Delivered UI',
    description:
      'High-performance, edge-rendered user interfaces designed for zero latency, responsive mobile fidelity, and accessibility.',
    technologies: ['Next.js 14 App Router', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'PWA Support'],
    components: [
      {
        title: 'Universal Client Applications',
        description: 'Responsive web, progressive web applications (PWA), and cross-platform mobile interfaces.',
        highlight: 'Sub-100ms Core Web Vitals',
      },
      {
        title: 'State & Animation Engine',
        description: 'Smooth 60fps micro-interactions, optimistic UI updates, and zero layout shift.',
        highlight: 'Fluid Glassmorphism UI',
      },
      {
        title: 'Dynamic SEO & Metadata',
        description: 'Automated OpenGraph generation, schema.org structured data, and search crawler indexation.',
        highlight: 'Full Google Search Indexing',
      },
    ],
  },
  {
    id: 'gateway',
    number: '02',
    name: 'API Gateway & Shared Services',
    badge: 'Zero-Trust Security',
    description:
      'Unified request routing, centralized authentication, role-based access control (RBAC), and traffic throttling.',
    technologies: ['Next.js Route Handlers', 'Edge Middleware', 'JOSE JWT Sessions', 'Zod Schema Validation', 'Upstash Redis'],
    components: [
      {
        title: 'Unified Auth & RBAC',
        description: 'Granular permissions for Superadmins, Tenants, Hospital Staff, Doctors, Brokers, and Buyers.',
        highlight: 'Role-Based Access Control',
      },
      {
        title: 'Validation & Sanitization',
        description: 'Strict compile-time and runtime Zod validation of all incoming payloads before module dispatch.',
        highlight: 'Zero Injection Vulnerabilities',
      },
      {
        title: 'Rate Limiting & Audit Logging',
        description: 'IP-based and token-based rate limiting with immutable audit trail logging for all administrative events.',
        highlight: 'Compliance-Ready Logs',
      },
    ],
  },
  {
    id: 'modules',
    number: '03',
    name: 'Modular Business Engines',
    badge: 'Domain-Driven Core',
    description:
      'Decoupled domain modules running isolated business logic that power each of our 7 flagship software products.',
    technologies: ['Domain Services', 'Event Emitters', 'Background Job Workers', 'Modular Monolith Architecture'],
    components: [
      {
        title: 'Real Estate & Property Engine',
        description: 'Interactive floor plan mapping, RERA compliance tracking, unit inventory, and automated broker commission splits.',
        highlight: 'PropSpace™ Core',
      },
      {
        title: 'Agritech & Mandi Escrow Engine',
        description: 'Live mandi price aggregation, multi-party escrow clearing, cold storage logistics, and farmer KYC verification.',
        highlight: 'KisanSetu™ Core',
      },
      {
        title: 'Clinical EHR & POS Engines',
        description: 'ABDM-compliant health record linking, fast OPD queue routing, table POS ordering, and multi-warehouse ERP.',
        highlight: 'MedPulse™ & DineFlow™',
      },
    ],
  },
  {
    id: 'infrastructure',
    number: '04',
    name: 'Data, Persistence & Cloud Integrations',
    badge: 'Enterprise Reliability',
    description:
      'High-availability relational databases, distributed caching, multi-region cloud storage, and secure third-party connectors.',
    technologies: ['PostgreSQL', 'Prisma ORM', 'Redis Cache', 'AWS S3 / Cloudinary', 'Razorpay & Stripe', 'Resend & Twilio'],
    components: [
      {
        title: 'ACID Relational Storage',
        description: 'Strongly-typed schemas with automated migration pipelines, read replicas, and point-in-time recovery.',
        highlight: 'Prisma ORM + PostgreSQL',
      },
      {
        title: 'Low-Latency Cache Tier',
        description: 'Distributed memory caching for frequently requested catalog data, session states, and mandi rates.',
        highlight: '< 5ms Cache Lookups',
      },
      {
        title: 'Mission-Critical Integrations',
        description: 'Pre-integrated with Razorpay, Stripe, WhatsApp Business API, Twilio SMS, Resend, and Government APIs.',
        highlight: 'Enterprise Webhook Handlers',
      },
    ],
  },
];

export default function ArchitectureDiagram() {
  const [activeTierId, setActiveTierId] = useState<string>('modules');

  const activeTier = tiers.find((t) => t.id === activeTierId) || tiers[2];

  return (
    <section id="architecture" className="py-20 md:py-28 relative bg-white border-y border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Slide 10 Technical Blueprint"
          title="Modular 4-Tier Enterprise"
          highlight="Platform Architecture"
          subtitle="Our products and custom solutions share a common, battle-tested architectural foundation designed for high throughput, sub-100ms latency, and zero-trust security."
        />

        {/* Desktop & Mobile Interactive Architecture Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4 Tiers Navigation Stack */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted mb-2">
              System Architecture Layers (Click to inspect)
            </div>

            {tiers.map((tier) => {
              const isActive = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  onClick={() => setActiveTierId(tier.id)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-200 relative overflow-hidden ${
                    isActive
                      ? 'bg-brand-dark text-white border-brand-dark shadow-subtle-md scale-[1.02]'
                      : 'bg-background hover:bg-white text-text-primary border-black/[0.08] hover:border-accent-orange/40'
                  }`}
                >
                  {/* Active accent pill on left border */}
                  {isActive && (
                    <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-accent-orange" />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        isActive
                          ? 'bg-white/10 text-accent-orange'
                          : 'bg-white text-text-muted border border-black/[0.06]'
                      }`}
                    >
                      Tier {tier.number}
                    </span>
                    <span
                      className={`text-[11px] font-mono ${
                        isActive ? 'text-white/60' : 'text-text-muted'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold leading-snug mb-1">
                    {tier.name}
                  </h4>

                  <p
                    className={`text-xs line-clamp-2 leading-relaxed ${
                      isActive ? 'text-white/80' : 'text-text-muted'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold">
                    <span className={isActive ? 'text-accent-orange' : 'text-brand-dark'}>
                      {isActive ? 'Currently Inspecting' : 'Click to View Layer Details'}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isActive ? 'translate-x-1 text-accent-orange' : ''
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            {/* Architecture Highlights Pill */}
            <div className="p-4 rounded-2xl bg-accent-peach border border-orange-200 text-brand-dark space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-accent-orange">
                <Shield className="w-4 h-4" />
                <span>Enterprise SLA Guarantee</span>
              </div>
              <p className="text-xs text-text-primary leading-relaxed">
                99.9% uptime target with automated multi-zone failover, daily automated database backups, and instant rollback deployments.
              </p>
            </div>
          </div>

          {/* Right Column: Layer Deep Dive View */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-10 bg-background border border-black/[0.08] shadow-subtle-md space-y-8">
              {/* Header */}
              <div className="border-b border-black/[0.06] pb-6">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold mb-2">
                  <span>Layer Deep Dive</span>
                  <span>•</span>
                  <span>Tier {activeTier.number}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark mb-3">
                  {activeTier.name}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {activeTier.description}
                </p>
              </div>

              {/* Photo 6 — Cloud Computing & Network Infrastructure */}
              <AnimatedGlassImage
                src="/images/cloud-technology.webp"
                alt="Adimire Cloud Computing & Data Center Infrastructure"
                aspectRatio="wide"
                glowColor="blue"
                floatingBadges={[
                  {
                    icon: Server,
                    label: 'Multi-Region Distributed Edge',
                    sublabel: '< 100ms Global Query Latency',
                    position: 'bottom-left',
                  },
                  {
                    icon: Shield,
                    label: 'SOC2 & ABDM Compliant',
                    sublabel: 'Encrypted Persistence',
                    position: 'top-right',
                  },
                ]}
              />

              {/* Technologies Badges */}
              <div>
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-accent-orange" />
                  <span>Approved Production Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeTier.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white border border-black/[0.08] text-brand-dark shadow-subtle-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Components Grid */}
              <div className="space-y-4">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted mb-2 flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-accent-orange" />
                  <span>Key Architecture Components</span>
                </div>

                {activeTier.components.map((comp, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-1.5">
                      <h5 className="text-sm font-bold text-brand-dark">
                        {comp.title}
                      </h5>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent-peach text-accent-orange border border-orange-200 font-semibold shrink-0">
                        {comp.highlight}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* System Qualities Footer */}
              <div className="pt-6 border-t border-black/[0.06] grid grid-cols-3 gap-4 text-center">
                <div className="p-3 rounded-xl bg-white border border-black/[0.04]">
                  <div className="text-lg font-bold font-mono text-brand-dark">&lt; 100ms</div>
                  <div className="text-[10px] text-text-muted uppercase font-mono mt-0.5">Latency Target</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/[0.04]">
                  <div className="text-lg font-bold font-mono text-brand-dark">100%</div>
                  <div className="text-[10px] text-text-muted uppercase font-mono mt-0.5">Type-Safe Endpoints</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/[0.04]">
                  <div className="text-lg font-bold font-mono text-brand-dark">SOC2 Ready</div>
                  <div className="text-[10px] text-text-muted uppercase font-mono mt-0.5">Audit Security</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
