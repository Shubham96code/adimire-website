'use client';

import React from 'react';
import { Link } from '@/lib/navigation';
import AppImage from '@/components/ui/AppImage';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ServicesMarquee from '@/components/ui/ServicesMarquee';
import { SERVICES_CATALOG } from '@/data/services-content';
import { DynamicIcon } from '@/lib/icons';
import { useSiteConfig } from '@/lib/site-config';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  ArrowDown,
  Play,
  Layers,
  ShieldCheck,
  Code2,
  Building2,
  BookOpen,
  Clock,
  CheckCircle2,
  Sparkles,
  Quote,
  Star,
} from 'lucide-react';

interface HomeProject {
  id: string;
  slug: string;
  title: string;
  projectType: string;
  status: string;
  industry: string;
  category: string;
  description: string;
  techStack: string | string[];
  screenshots: string | string[];
}

interface HomeArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
}

interface HomeProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
}

interface HomeTestimonial {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  rating: number;
}

interface HomeExperienceProps {
  projects: HomeProject[];
  articles: HomeArticle[];
  products: HomeProduct[];
  testimonials?: HomeTestimonial[];
}

const PROJECT_TYPE_LABELS: Record<string, string> = {
  INTERNAL_PROTOTYPE: 'Internal Prototype',
  CONCEPT_PLATFORM: 'Concept Platform',
  REFERENCE_ARCHITECTURE: 'Reference Architecture',
  CLIENT_WORK: 'Client Engagement',
};

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discuss',
    subtitle: 'Requirement Discovery & System Mapping',
    desc: 'Direct technical sessions with our Pune engineering architects to align user workflows, API boundaries, role permissions, and delivery milestones.',
  },
  {
    step: '02',
    title: 'Prototype',
    subtitle: 'Interactive Blueprints & Data Contracts',
    desc: 'Rapid reference prototypes validated against real relational schemas and typed Next.js + Zod interfaces before heavy implementation begins.',
  },
  {
    step: '03',
    title: 'Build & Launch',
    subtitle: 'Production Delivery & Full Code Ownership',
    desc: 'Resilient web, mobile, AI, and cloud platforms engineered in clean TypeScript with server-enforced RBAC security and full IP ownership.',
  },
];

function getStatusBadgeClass(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes('active') || normalized.includes('production')) {
    return 'bg-emerald-400/15 text-emerald-200 border-emerald-400/35';
  }
  if (normalized.includes('development') || normalized.includes('r&d')) {
    return 'bg-amber-400/15 text-amber-200 border-amber-400/35';
  }
  return 'bg-cyan-400/15 text-cyan-200 border-cyan-400/35';
}

export default function HomeExperience({
  projects,
  articles,
  products,
  testimonials = [],
}: HomeExperienceProps) {
  const { settings } = useSiteConfig();

  const heroBadge = settings.home_badge || 'Adimire Ent • Narhe, Pune';
  const heroPrefix = settings.home_headline_prefix || 'Transforming Ideas Into';
  const heroHighlight = settings.home_headline_highlight || 'Intelligent';
  const heroSuffix = settings.home_headline_suffix || 'Digital Solutions.';
  const heroSub =
    settings.home_subheadline ||
    'We architect modern web platforms, mobile applications, grounded AI workflows, and resilient cloud software built for clarity and full ownership.';
  const primaryCta = settings.home_primary_cta || 'Start a Project';
  const secondaryCta = settings.home_secondary_cta || 'Explore 8 Services';
  const ctaPrefix = settings.home_cta_title_prefix || 'Ready to build a clean,';
  const ctaHighlight = settings.home_cta_title_highlight || 'scalable';
  const ctaSuffix = settings.home_cta_title_suffix || 'software platform?';
  const ctaSubtitle =
    settings.home_cta_subtitle ||
    'Share your requirements with our Pune engineering team or register a Client Account to track project inquiries and delivery milestones directly.';

  return (
    <div className="relative">
      {settings.announcement_banner?.trim() && (
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
          <div className="rounded-full bg-[#071122]/85 backdrop-blur-xl border border-cyan-300/35 px-4 py-2 text-center text-xs font-mono text-cyan-200 shadow-sm">
            {settings.announcement_banner}
          </div>
        </div>
      )}
      {/* ZONE 1: HERO SECTION — Pastel Dreamscape Dunes & Reflective Water */}
      <section className="relative -mt-24 sm:-mt-28 pt-28 sm:pt-36 pb-16 sm:pb-24 min-h-[88vh] flex flex-col justify-between overflow-hidden">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col justify-between gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-4 sm:pt-8">
            {/* Left-Aligned Light-Weight Sans Headline with One Italic Serif Accent Word */}
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/65 backdrop-blur-md border border-[#0A1628]/15 text-[#0A1628] text-xs font-mono font-semibold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>{heroBadge}</span>
              </div>

              <h1 className="text-[clamp(2.5rem,5.4vw,4.6rem)] font-light tracking-[-0.025em] text-[#0A1628] leading-[1.06]">
                {heroPrefix}{' '}
                <em className="font-serif italic font-normal text-[#1E3A8A]">
                  {heroHighlight}
                </em>{' '}
                {heroSuffix}
              </h1>

              <p className="text-base sm:text-lg text-[#1E293B] font-normal leading-relaxed max-w-xl">
                {heroSub}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#0A1628] hover:bg-[#0A1628] hover:text-white shadow-[0_14px_34px_-8px_rgba(10,22,40,0.28)] transition-all"
                >
                  <span>{primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white/45 hover:bg-white/75 text-[#0A1628] border border-[#0A1628]/35 backdrop-blur-md transition-all"
                >
                  <span>{secondaryCta}</span>
                </Link>

                <Link
                  href="/brand-film"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full text-xs font-semibold text-[#0A1628] hover:bg-white/40 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Brand Film</span>
                </Link>
              </div>
            </div>

            {/* Bottom-Right Translucent Glass Scroll Prompt Card */}
            <a
              href="#process"
              className="peach-glass-hero self-start lg:self-end rounded-3xl px-5 py-4 text-[#0A1628] inline-flex items-center gap-4 group hover:bg-white/75 transition-all min-h-[44px]"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-semibold tracking-tight flex items-center gap-1.5">
                  <span>Scroll down &amp; dive in</span>
                </div>
                <div className="text-[11px] font-mono text-[#334155]">
                  8 engineering practices
                </div>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#0A1628] text-white flex items-center justify-center shrink-0 group-hover:translate-y-0.5 transition-transform">
                <ArrowDown className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Grounded Pillars Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl pt-2">
            {[
              { title: 'Full Ownership', desc: 'Client-owned code & IP' },
              { title: 'RBAC + RLS', desc: 'Server-enforced security' },
              { title: 'Direct Architects', desc: 'Transparent milestones' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/55 backdrop-blur-md border border-white/75 px-4 py-3 text-[#0A1628]"
              >
                <div className="text-xs sm:text-sm font-semibold">{item.title}</div>
                <div className="text-[11px] text-[#334155] mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ZONE 2: PROCESS & SERVICES — Deep Navy Scene with Soft Cyan Light */}
      <section id="process" className="py-20 sm:py-24 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Engineering Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
              Three stages from concept to{' '}
              <em className="font-serif italic font-normal text-cyan-300">resilient</em>{' '}
              delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="peach-glass-card rounded-3xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-light font-mono text-cyan-300/90">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
                      Phase {item.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <div className="text-xs font-mono text-cyan-300 mt-1">{item.subtitle}</div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES STAGGERED GLASS GRID */}
      <section className="py-16 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Engineering Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                Dedicated engineering practices across the{' '}
                <em className="font-serif italic font-normal text-cyan-300">modern</em> stack
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Each discipline has a dedicated technical specification page covering business challenges, our engineering approach, technology stack, and relevant prototypes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/25 text-xs font-semibold text-white hover:bg-white/10 shrink-0"
            >
              <span>All 8 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <ScrollReveal
            staggerSelector=".service-tile"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 lg:pb-10"
          >
            {SERVICES_CATALOG.map((srv, idx) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className={`service-tile peach-glass-card rounded-3xl h-full p-6 flex flex-col justify-between group ${
                  idx % 2 === 1 ? 'lg:translate-y-8' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-[#041122] transition-colors">
                      <DynamicIcon name={srv.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-200 px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                      SERVICE
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mb-1.5">{srv.category}</div>
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {srv.shortDesc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-cyan-300 min-h-[44px]">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* INFINITE GLOWING CYAN SERVICES MARQUEE */}
      <ServicesMarquee />

      {/* SYSTEM ARCHITECTURE BAND */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Cross-Platform Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight leading-tight">
                Synchronized web &amp; mobile experiences connected in{' '}
                <em className="font-serif italic font-normal text-cyan-300">real time</em>.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every platform we ship unifies responsive Next.js web dashboards with native mobile companions over a clean, typed API layer and role-isolated relational database.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { icon: Code2, title: 'Typed Next.js + React', desc: 'Server Components & Zod contracts' },
                  { icon: ShieldCheck, title: 'RBAC & Row Security', desc: 'Middleware & database isolation' },
                  { icon: Layers, title: 'Modular Monolith Core', desc: 'ACID integrity without sprawl' },
                  { icon: Building2, title: 'Pune Engineering Studio', desc: 'Direct architect communication' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="peach-glass rounded-2xl p-4 flex items-start gap-3"
                    >
                      <Icon className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-semibold text-white">{item.title}</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_-14px_rgba(2,8,23,0.85)]">
                <AppImage
                  src="/images/modern-architecture.webp"
                  alt="Adimire Software Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZONE 3: SOLUTIONS & PORTFOLIO — Dark Volumetric Depth */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Solutions Division
                </span>
                <h2 className="text-2xl sm:text-4xl font-light text-white mt-1.5">
                  Internal Software{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Prototypes</em>{' '}
                  &amp; Accelerators
                </h2>
              </div>
              <Link
                href="/solutions"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 min-h-[44px]"
              >
                Explore All Solutions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-xs font-mono text-slate-300 mb-8 pb-4 border-b border-white/10">
              Classification Legend:{' '}
              <span className="text-emerald-300">Active</span> (production module) •{' '}
              <span className="text-cyan-300">Prototype</span> (interactive reference build) •{' '}
              <span className="text-amber-300">In Development</span> (active R&amp;D engineering)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(0, 4).map((prod) => (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="peach-glass-card h-full p-6 rounded-3xl group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border font-semibold ${getStatusBadgeClass(
                          prod.status
                        )}`}
                      >
                        {prod.status}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {prod.category}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 mb-1.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/10 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1 min-h-[44px]">
                    Inspect Blueprint <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Portfolio &amp; Reference Work
                </span>
                <h2 className="text-2xl sm:text-4xl font-light text-white mt-1.5">
                  Transparent Engineering{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Case Studies</em>
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 min-h-[44px]"
              >
                View Full Portfolio <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((proj) => {
                const screenshots = parseJsonSafe<string[]>(proj.screenshots, []);
                const tech = parseJsonSafe<string[]>(proj.techStack, []);
                const cover = screenshots[0] || '/images/modern-architecture.webp';

                return (
                  <Link
                    key={proj.id}
                    href={`/portfolio/${proj.slug}`}
                    className="peach-glass-card rounded-3xl h-full overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-[#040B18] overflow-hidden">
                        <AppImage
                          src={cover}
                          alt={proj.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#050D1E]/90 border border-white/20 text-white text-[10px] font-mono">
                          {PROJECT_TYPE_LABELS[proj.projectType] || proj.projectType}
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="text-[11px] font-mono text-cyan-300 font-semibold mb-1.5">
                          {proj.industry} • {proj.status}
                        </div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/10 border border-white/10 text-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-cyan-300 min-h-[44px]">
                      <span>Read Architecture Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS & ZONE 4 UNDERWATER FINAL CTA */}
      <section className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Insights
                </span>
                <h2 className="text-2xl sm:text-4xl font-light text-white mt-1.5">
                  Engineering Notes &amp;{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Architecture</em>{' '}
                  Guides
                </h2>
              </div>
              <Link
                href="/insights"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 min-h-[44px]"
              >
                All Articles <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.slice(0, 2).map((art) => (
                <Link
                  key={art.id}
                  href={`/insights/${art.slug}`}
                  className="peach-glass-card rounded-3xl h-full p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-3">
                      <span className="text-cyan-300 font-semibold flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> {art.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {art.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/10 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1 min-h-[44px]">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {testimonials.length > 0 && (
            <div className="space-y-8">
              <div className="max-w-2xl">
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Testimonials
                </span>
                <h2 className="text-2xl sm:text-4xl font-light text-white mt-1.5">
                  Verified{' '}
                  <em className="font-serif italic font-normal text-cyan-300">Perspectives</em>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((item) => (
                  <div
                    key={item.id}
                    className="peach-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Quote className="w-5 h-5 text-cyan-300" />
                        <div className="flex items-center gap-0.5 text-amber-300">
                          {Array.from({ length: Math.min(5, Math.max(1, item.rating || 5)) }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <div className="text-sm font-semibold text-white">{item.authorName}</div>
                      <div className="text-[11px] font-mono text-cyan-200 mt-0.5">
                        {item.authorRole} • {item.company}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ZONE 4: HUGE CENTERED UNDERWATER FINAL CTA */}
          <div className="max-w-4xl mx-auto text-center py-8 sm:py-16 space-y-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-mono text-cyan-200">
              <CheckCircle2 className="w-4 h-4 text-cyan-300" />
              <span>Direct Technical Consultation</span>
            </div>

            <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] font-light text-white leading-[1.08] tracking-tight">
              {ctaPrefix}{' '}
              <em className="font-serif italic font-normal text-cyan-300">{ctaHighlight}</em>{' '}
              {ctaSuffix}
            </h2>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              {ctaSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 shadow-[0_14px_34px_-8px_rgba(2,8,23,0.65)] transition-all"
              >
                <span>Start an Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 min-h-[44px] px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md transition-all"
              >
                Explore Careers
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
