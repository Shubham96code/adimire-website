'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import HeroScene3D from '@/components/three/HeroScene3D';
import NetworkMesh3D from '@/components/three/NetworkMesh3D';
import SceneStage3D from '@/components/three/SceneStage3D';
import type { ServiceSceneVariant } from '@/components/three/models/ServiceModels';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TiltCard3D from '@/components/ui/TiltCard3D';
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
  Database,
  Shield,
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

const QUICK_SHOWCASE_SCENES: {
  id: ServiceSceneVariant;
  label: string;
}[] = [
  { id: 'web', label: 'Web Browser 3D' },
  { id: 'mobile', label: 'Mobile App 3D' },
  { id: 'ai', label: 'Neural AI Brain' },
  { id: 'cloud', label: 'Cloud Infra' },
  { id: 'cybersecurity', label: 'Security Shield' },
  { id: 'database', label: '3D Database' },
  { id: 'devops', label: 'CI/CD Pipeline' },
  { id: 'ux', label: 'UI/UX Studio' },
];

export default function HomeExperience({
  projects,
  articles,
  products,
}: HomeExperienceProps) {
  const [activeServiceScene, setActiveServiceScene] = useState<ServiceSceneVariant>('web');
  const [activeServiceLabel, setActiveServiceLabel] = useState('Web Development');
  const archSectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);

  useEffect(() => {
    const onScroll = () => {
      if (!archSectionRef.current) return;
      const rect = archSectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const ratio = 1 - Math.min(1, Math.max(0, (rect.top + rect.height * 0.4) / (vh + rect.height)));
      setScrollProgress(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative">
      {/* ================================================================ */}
      {/* 1. HERO SECTION (Abyssal Navy + Jellyfish-in-Glass 3D Specimen)  */}
      {/* ================================================================ */}
      <section className="relative -mt-24 sm:-mt-28 pt-28 sm:pt-36 pb-16 md:pb-24 bg-gradient-to-br from-[#040814] via-[#0A1628] to-[#0B1E3D] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-sky-500/15 blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-sky-400/30 text-sky-300 text-xs font-mono font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Adimire Ent • Narhe, Pune</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Transforming Ideas Into{' '}
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Intelligent 3D Digital Solutions.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                We architect modern web platforms, mobile applications, grounded AI workflows, interactive WebGL systems, and resilient cloud software built for clarity and full ownership.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#2563EB] hover:bg-sky-500 text-white transition-all shadow-[0_12px_30px_-8px_rgba(37,99,235,0.65)]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-md transition-all"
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

            <div className="lg:col-span-6">
              <HeroScene3D />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. SERVICES OVERVIEW + LIVE 3D SERVICE MODEL INSPECTOR           */}
      {/* ================================================================ */}
      <section className="py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                Engineering Capabilities • Interactive 3D
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1628] tracking-tight">
                Hover or choose any engineering practice to inspect its 3D model
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                Each discipline has a dedicated technical specification page covering business challenges, engineering workflow, technology stack, and interactive 3D architecture previews.
              </p>

              {/* Interactive Quick 3D Model Selector Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {QUICK_SHOWCASE_SCENES.map((item) => {
                  const selected = activeServiceScene === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveServiceScene(item.id);
                        setActiveServiceLabel(item.label);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all ${
                        selected
                          ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-sm'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#2563EB]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SceneStage3D
                scene={activeServiceScene}
                label={`3D Model // ${activeServiceLabel}`}
                sublabel="Drag to rotate"
                variant="dark"
                heightClass="h-[290px] sm:h-[320px]"
              />
            </div>
          </div>

          <ScrollReveal
            staggerSelector=".service-tile"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SERVICES_CATALOG.map((srv) => (
              <TiltCard3D key={srv.slug} className="service-tile rounded-3xl">
                <Link
                  href={`/services/${srv.slug}`}
                  onMouseEnter={() => {
                    setActiveServiceScene(srv.threeVariant);
                    setActiveServiceLabel(srv.title);
                  }}
                  className="editorial-card h-full p-6 flex flex-col justify-between group"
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
              </TiltCard3D>
            ))}
          </ScrollReveal>

          {/* Cybersecurity & Database Specialized Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div
              onMouseEnter={() => {
                setActiveServiceScene('cybersecurity');
                setActiveServiceLabel('Security Shield');
              }}
              className="rounded-2xl p-5 bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0A1628]">Cybersecurity &amp; Server RBAC</div>
                  <div className="text-xs text-slate-600">Edge middleware, Zod validation &amp; Postgres RLS policies.</div>
                </div>
              </div>
              <Link href="/technology" className="text-xs font-semibold text-[#2563EB] hover:underline shrink-0">
                Inspect →
              </Link>
            </div>

            <div
              onMouseEnter={() => {
                setActiveServiceScene('database');
                setActiveServiceLabel('3D Database');
              }}
              className="rounded-2xl p-5 bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0A1628]">Database Architecture</div>
                  <div className="text-xs text-slate-600">Indexed PostgreSQL &amp; Prisma schemas built for ACID safety.</div>
                </div>
              </div>
              <Link href="/technology" className="text-xs font-semibold text-[#2563EB] hover:underline shrink-0">
                Inspect →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. FLOATING 3D MOCKUPS, SCROLL MOTION & INTERACTIVE NETWORK      */}
      {/* ================================================================ */}
      <section ref={archSectionRef} className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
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

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/technology"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-[#0A1628] text-white hover:bg-[#2563EB] transition-colors"
                >
                  <span>Explore 3D Technology Stack</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold bg-white border border-slate-200 text-[#0A1628] hover:border-blue-300"
                >
                  <span>All 3D Service Models</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              <SceneStage3D
                scene="mockups"
                label="Web & Mobile 3D Interface Mockups"
                sublabel="Scroll-reactive depth"
                variant="dark"
                heightClass="h-[310px] sm:h-[340px]"
                scrollProgress={scrollProgress}
              />
              <NetworkMesh3D className="h-[240px] sm:h-[260px]" />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. INTERNAL SOLUTION PROTOTYPES & AUDITED PORTFOLIO (3D TILT)    */}
      {/* ================================================================ */}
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
                <TiltCard3D key={prod.id} className="rounded-2xl">
                  <Link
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
                </TiltCard3D>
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
                View Full 3D Portfolio <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((proj) => {
                const screenshots = parseJsonSafe<string[]>(proj.screenshots, []);
                const tech = parseJsonSafe<string[]>(proj.techStack, []);
                const cover = screenshots[0] || '/images/modern-architecture.webp';

                return (
                  <TiltCard3D key={proj.id} className="rounded-3xl">
                    <Link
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
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0A1628]/85 backdrop-blur-sm text-white text-[10px] font-mono">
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
                  </TiltCard3D>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. INSIGHTS & PROJECT INITIATION CTA                             */}
      {/* ================================================================ */}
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
                <TiltCard3D key={art.id} className="rounded-3xl">
                  <Link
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
                </TiltCard3D>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0A1628] text-white p-8 sm:p-14 border border-white/10 shadow-xl relative overflow-hidden">
            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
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
