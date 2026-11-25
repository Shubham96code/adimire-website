'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { SERVICES_CATALOG } from '@/data/services-content';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  Play,
  Layers,
  ShieldCheck,
  Code2,
  Building2,
  BookOpen,
  Clock,
  CheckCircle2,
  Sparkles,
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
  techStack: string;
  screenshots: string;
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

interface HomeExperienceProps {
  projects: HomeProject[];
  articles: HomeArticle[];
  products: HomeProduct[];
}

const PROJECT_TYPE_LABELS: Record<string, string> = {
  INTERNAL_PROTOTYPE: 'Internal Prototype',
  CONCEPT_PLATFORM: 'Concept Platform',
  REFERENCE_ARCHITECTURE: 'Reference Architecture',
  CLIENT_WORK: 'Client Engagement',
};

export default function HomeExperience({
  projects,
  articles,
  products,
}: HomeExperienceProps) {
  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section className="relative -mt-24 sm:-mt-28 pt-28 sm:pt-36 pb-16 md:pb-24 bg-[#0A1628] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-sky-400/30 text-sky-300 text-xs font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Adimire Ent • Narhe, Pune</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Transforming Ideas Into Intelligent Digital Solutions.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              We architect modern web platforms, mobile applications, grounded AI workflows, and resilient cloud software built for clarity and full ownership.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#2563EB] hover:bg-sky-500 text-white transition-all"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all"
              >
                <span>Explore 8 Services</span>
              </Link>

              <Link
                href="/brand-film"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-semibold text-sky-200 hover:text-white transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Brand Film</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-sm font-bold text-white">Full Ownership</div>
                <div className="text-xs text-slate-400 mt-0.5">Client-owned code &amp; IP</div>
              </div>
              <div>
                <div className="text-sm font-bold text-white">RBAC + RLS</div>
                <div className="text-xs text-slate-400 mt-0.5">Server-enforced security</div>
              </div>
              <div>
                <div className="text-sm font-bold text-white">Direct Architects</div>
                <div className="text-xs text-slate-400 mt-0.5">Transparent milestones</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW */}
      <section className="py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
              Engineering Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
              Dedicated engineering practices across the modern stack
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Each discipline has a dedicated technical specification page covering business challenges, our engineering approach, technology stack, and relevant prototypes.
            </p>
          </div>

          <ScrollReveal
            staggerSelector=".service-tile"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SERVICES_CATALOG.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="service-tile editorial-card h-full p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <DynamicIcon name={srv.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 px-2.5 py-0.5 rounded-full bg-slate-100">
                      {srv.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {srv.shortDesc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]">
                  <span>View Specification</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 3. SYSTEM ARCHITECTURE */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                Cross-Platform Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
                Synchronized web &amp; mobile experiences connected in real time.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every platform we ship unifies responsive Next.js web dashboards with native mobile companions over a clean, typed API layer and role-isolated relational database.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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
                      className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-subtle-sm flex items-start gap-3"
                    >
                      <Icon className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#0A1628]">{item.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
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

      {/* 4. SOLUTIONS & AUDITED PORTFOLIO */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                  Solutions Division
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
                  Internal Software Prototypes &amp; Accelerators
                </h2>
              </div>
              <Link
                href="/solutions"
                className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                Explore All Solutions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.slice(0, 4).map((prod) => (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:bg-white transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200 font-semibold">
                        {prod.status}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {prod.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0A1628] group-hover:text-[#2563EB] mb-1.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-200/70 text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1">
                    Inspect Blueprint <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                  Portfolio &amp; Reference Work
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
                  Transparent Engineering Case Studies
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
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
                    className="editorial-card h-full overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={cover}
                          alt={proj.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0A1628]/85 text-white text-[10px] font-mono">
                          {PROJECT_TYPE_LABELS[proj.projectType] || proj.projectType}
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="text-[11px] font-mono text-[#2563EB] font-semibold mb-1.5">
                          {proj.industry} • {proj.status}
                        </div>
                        <h3 className="text-lg font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 text-slate-600"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]">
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

      {/* 5. INSIGHTS & CTA */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                  Insights
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
                  Engineering Notes &amp; Architecture Guides
                </h2>
              </div>
              <Link
                href="/insights"
                className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                All Articles <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.slice(0, 2).map((art) => (
                <Link
                  key={art.id}
                  href={`/insights/${art.slug}`}
                  className="editorial-card h-full p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-3">
                      <span className="text-[#2563EB] font-semibold flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> {art.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {art.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0A1628] text-white p-8 sm:p-14 border border-white/10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Direct Technical Consultation</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                  Ready to build a clean, scalable software platform?
                </h2>
                <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                  Share your requirements with our Pune engineering team or register a Client Account to track project inquiries and delivery milestones directly.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#2563EB] hover:bg-blue-500 text-white transition-colors inline-flex items-center gap-2"
                >
                  <span>Start an Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/careers"
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors"
                >
                  Explore Careers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
