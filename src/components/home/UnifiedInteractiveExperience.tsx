'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import HeroVisualComposition from '@/components/hero/HeroVisualComposition';
import SectionHeading from '@/components/ui/SectionHeading';
import BusinessDivisions from '@/components/home/BusinessDivisions';
import ServicesShowcase, { ServiceItem } from '@/components/home/ServicesShowcase';
import ProductsShowcase, { ProductItem } from '@/components/home/ProductsShowcase';
import IndustriesShowcase from '@/components/home/IndustriesShowcase';
import InteractiveProcessTimeline from '@/components/home/InteractiveProcessTimeline';
import WhyAdimire from '@/components/home/WhyAdimire';
import ArchitectureDiagram from '@/components/home/ArchitectureDiagram';
import FaqSection from '@/components/home/FaqSection';
import LeadForm from '@/components/forms/LeadForm';
import DemoRequestForm from '@/components/forms/DemoRequestForm';
import AnimatedGlassImage from '@/components/ui/AnimatedGlassImage';
import InteractiveDetailModal, { ModalData } from '@/components/modals/InteractiveDetailModal';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Shield,
  Zap,
  Globe,
  CheckCircle2,
  Calendar,
  Briefcase,
  Terminal,
  BookOpen,
  Clock,
  User,
  MapPin,
  Target,
  Users2,
  ShieldCheck,
  Laptop,
  GraduationCap,
  Heart,
  Video,
  Play,
  Lock,
  MessageCircle,
} from 'lucide-react';

interface UnifiedInteractiveExperienceProps {
  portfolioProjects: any[];
  articles: any[];
  careerOpenings: any[];
}

export default function UnifiedInteractiveExperience({
  portfolioProjects,
  articles,
  careerOpenings,
}: UnifiedInteractiveExperienceProps) {
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<ModalData | null>(null);

  // Form pre-fill states
  const [selectedService, setSelectedService] = useState('Custom Software Development');
  const [selectedProduct, setSelectedProduct] = useState('Adimire PropSpace™');

  // Modal open handlers
  const openServiceModal = (srv: ServiceItem) => {
    setModalData({
      type: 'service',
      title: srv.title,
      category: srv.tag,
      description: srv.shortDesc,
      features: srv.features || [srv.benefit],
      deliverables: srv.deliverables || ['Full source code repository', 'Architectural blueprint', 'Automated test suite'],
      serviceSlug: srv.slug,
    });
    setModalOpen(true);
  };

  const openProductModal = (prod: ProductItem) => {
    setModalData({
      type: 'product',
      title: prod.name,
      subtitle: prod.headline,
      category: prod.badge,
      description: prod.description,
      features: prod.features,
      techStack: prod.techStack,
      productSlug: prod.slug,
    });
    setModalOpen(true);
  };

  const openProjectModal = (proj: any) => {
    const results = parseJsonSafe<string[]>(proj.results, []);
    const techStack = parseJsonSafe<string[]>(proj.techStack, []);
    setModalData({
      type: 'project',
      title: proj.title,
      category: `${proj.industry} • ${proj.category}`,
      description: proj.description,
      challenge: proj.challenge,
      solution: proj.solution,
      results,
      techStack,
    });
    setModalOpen(true);
  };

  const openArticleModal = (art: any) => {
    setModalData({
      type: 'article',
      title: art.title,
      category: art.category,
      description: art.excerpt,
      content: art.content,
      author: art.author,
      readTime: art.readTime,
    });
    setModalOpen(true);
  };

  const openJobModal = (job: any) => {
    setModalData({
      type: 'job',
      title: job.title,
      department: job.department,
      experience: job.experience,
      location: job.location,
      jobId: job.id,
    });
    setModalOpen(true);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Prevent browser from restoring old scrolled-down position on initial page load
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      // If there is no specific section anchor in URL, ensure the page starts strictly at the top (y = 0)
      if (!window.location.hash || window.location.hash === '#hero' || window.location.hash === '#top') {
        window.scrollTo(0, 0);
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
        // Double check after hydration tick to prevent any browser jump
        const timer = setTimeout(() => {
          if (!window.location.hash || window.location.hash === '#hero' || window.location.hash === '#top') {
            window.scrollTo(0, 0);
          }
        }, 30);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const scrollToAnchor = (id: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (id === 'hero' || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative">
      {/* ======================================================== */}
      {/* SECTION 01 — HERO (#hero)                                */}
      {/* ======================================================== */}
      <section id="hero" className="relative pt-24 sm:pt-32 pb-20 md:pb-28 overflow-hidden">
        {/* Subtle atmospheric ambient glow */}
        <div className="ambient-glow-orange w-96 h-96 -top-20 -left-20 opacity-50" />
        <div className="ambient-glow-amber w-96 h-96 top-40 right-0 opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Editorial Headline & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] text-brand-dark text-xs font-mono font-medium shadow-subtle-sm">
                <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
                <span>Next-Generation Digital Engineering</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-dark leading-[1.08]">
                Transforming Ideas Into{' '}
                <span className="bg-gradient-to-r from-accent-orange via-accent-orange to-accent-amber bg-clip-text text-transparent">
                  Intelligent Digital
                </span>{' '}
                Solutions.
              </h1>

              <p className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed">
                We engineer innovative software, intelligent platforms and scalable digital experiences that help businesses move forward.
              </p>

              {/* Primary & Secondary CTAs (Blueprint Action Points) */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  onClick={(e) => scrollToAnchor('services', e)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-all duration-200 shadow-sm hover:shadow-orange-soft active:scale-95"
                >
                  Explore Solutions
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={(e) => scrollToAnchor('contact', e)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold glass-button-light text-brand-dark hover:text-brand-dark border border-black/10 transition-all"
                >
                  Request a Quote
                </button>

                <Link
                  href="/brand-film"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-all shadow-md active:scale-95 group"
                >
                  <Play className="w-3.5 h-3.5 fill-white text-white group-hover:fill-brand-dark group-hover:text-brand-dark transition-colors" />
                  <span>Watch Brand Film (60s)</span>
                </Link>

                <button
                  onClick={(e) => scrollToAnchor('demo', e)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-accent-orange hover:text-accent-amber transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book Live Demo
                </button>

                <a
                  href="https://wa.me/919766188988?text=Hi%20Adimire%20team,%20I%20would%20like%20to%20discuss%20a%20digital%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Micro trust indicators */}
              <div className="pt-6 border-t border-black/[0.06] grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-brand-dark">
                    Sub-100ms
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5">Edge Query Latency</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-brand-dark">
                    Zero-Bloat
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5">Modular TypeScript</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-brand-dark">
                    Enterprise
                  </div>
                  <div className="text-[11px] text-text-muted mt-0.5">SLA-Backed Systems</div>
                </div>
              </div>
            </div>

            {/* Right Column: Custom Visual Composition */}
            <div className="lg:col-span-6 relative">
              <HeroVisualComposition />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 01B — 3 BUSINESS DIVISIONS (#divisions)           */}
      {/* ======================================================== */}
      <section id="divisions" className="py-20 md:py-28 relative bg-background border-t border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Strategic Operating Structure"
            title="Three Strategic"
            highlight="Business Divisions"
            subtitle="Organized to support enterprises across bespoke digital transformation, off-the-shelf industry software engines, and deep domain vertical solutions."
          />

          <BusinessDivisions onScrollTo={scrollToAnchor} />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 02 — ABOUT & MANIFESTO (#about)                  */}
      {/* ======================================================== */}
      <section id="about" className="py-20 md:py-28 relative bg-white border-y border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            {/* Left: Manifesto Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wider uppercase">
                Corporate Manifesto
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
                Technology Built Around Business Ambition.
              </h2>
              <p className="text-base sm:text-lg text-text-muted leading-relaxed">
                At Adimire Ent, we bridge deep software engineering with modern digital design. We partner with visionary leaders, high-growth enterprises, and institutional organizations to solve high-complexity business challenges through intelligent, scalable software.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-background border border-black/[0.05]">
                  <div className="text-xl font-bold font-mono text-brand-dark">100%</div>
                  <div className="text-xs text-text-muted mt-0.5">Custom Codebase Ownership</div>
                </div>
                <div className="p-4 rounded-2xl bg-background border border-black/[0.05]">
                  <div className="text-xl font-bold font-mono text-accent-orange">Bi-Weekly</div>
                  <div className="text-xs text-text-muted mt-0.5">Agile Production Sprints</div>
                </div>
              </div>
            </div>

            {/* Right: Photo 1 — Engineering Studio with 3D Tilt & Floating Badges */}
            <div className="lg:col-span-5">
              <AnimatedGlassImage
                src="/images/team-engineering.webp"
                alt="Adimire Engineering Studio Collaboration"
                aspectRatio="video"
                glowColor="orange"
                floatingBadges={[
                  {
                    icon: Users2,
                    label: 'Focused Full-Stack Engineering',
                    sublabel: 'Pune Engineering Center (Narhe)',
                    position: 'bottom-left',
                  },
                  {
                    icon: CheckCircle2,
                    label: 'Agile Delivery Pods',
                    sublabel: 'Zero-Defect Code Reviews',
                    position: 'top-right',
                  },
                ]}
              />
            </div>
          </div>

          {/* Three Strategic Core Disciplines */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="p-8 rounded-3xl bg-background border border-black/[0.06] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center text-brand-dark shadow-sm">
                <Cpu className="w-6 h-6 text-accent-orange" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                Discipline 01
              </div>
              <h3 className="text-xl font-bold text-brand-dark">
                Software Engineering Rigor
              </h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                We build with strict type-safety, clean domain-driven architecture, and automated test pipelines. Our solutions scale horizontally under high transactional loads without technical debt.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-background border border-black/[0.06] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center text-brand-dark shadow-sm">
                <Sparkles className="w-6 h-6 text-accent-amber" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-accent-amber font-semibold">
                Discipline 02
              </div>
              <h3 className="text-xl font-bold text-brand-dark">
                Human-Centered Product Design
              </h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Great software must feel effortless. We create design systems that minimize cognitive load, elevate brand credibility, and convert complex workflows into intuitive user interactions.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-background border border-black/[0.06] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center text-brand-dark shadow-sm">
                <Globe className="w-6 h-6 text-brand-dark" />
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-brand-dark font-semibold">
                Discipline 03
              </div>
              <h3 className="text-xl font-bold text-brand-dark">
                Intelligent Platform Architecture
              </h3>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                From proprietary multi-tenant SaaS engines to machine learning pipelines, we transform business bottlenecks into autonomous, high-velocity digital capabilities.
              </p>
            </div>
          </div>

          {/* Four Architectural Tenets */}
          <div className="pt-8 border-t border-black/[0.06]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Zap, title: 'High Velocity', desc: 'Sub-second page speeds, optimized server rendering, and instant edge responses.' },
                { icon: ShieldCheck, title: 'Zero-Trust Security', desc: 'Encrypted communication, role-based permissions, and strict data isolation.' },
                { icon: Cpu, title: 'Modular Foundations', desc: 'Domain-driven modular software designed to grow seamlessly as your traffic scales.' },
                { icon: Users2, title: 'Human-Centered UX', desc: 'Clean typography, intuitive navigation, and beautiful frosted glass accents.' },
              ].map((tenet, idx) => {
                const Icon = tenet.icon;
                return (
                  <div key={idx} className="editorial-card p-6 bg-white border border-black/[0.06] shadow-subtle-sm">
                    <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-brand-dark mb-1">{tenet.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed">{tenet.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 03 — OUR SERVICES (#services)                    */}
      {/* ======================================================== */}
      <section id="services" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Engineering Capabilities"
            title="Tailored Software & Digital"
            highlight="Transformation Services"
            subtitle="Eight core competencies engineered to take ambitious businesses from initial concept to high-velocity market dominance. Click any capability to view full blueprint specs."
          />

          <ServicesShowcase
            onOpenServiceModal={openServiceModal}
            onSelectServiceForContact={(name) => setSelectedService(name)}
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 04 — SOFTWARE PRODUCTS (#products)               */}
      {/* ======================================================== */}
      <section id="products" className="py-24 md:py-32 dark-canvas relative overflow-hidden">
        {/* Ambient lighting inside dark canvas */}
        <div className="ambient-glow-orange w-[500px] h-[500px] -top-32 -right-32 opacity-25" />
        <div className="ambient-glow-amber w-[450px] h-[450px] -bottom-20 -left-20 opacity-20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            theme="dark"
            badge="Proprietary SaaS Suites"
            title="Enterprise Platforms Built for"
            highlight="Scale & Impact"
            subtitle="Engineered to solve industry-specific operational bottlenecks with zero compromise on security, performance, and user adoption."
          />

          <ProductsShowcase
            onOpenProductModal={openProductModal}
            onSelectProductForDemo={(name) => setSelectedProduct(name)}
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 05 — INDUSTRIES (#industries)                    */}
      {/* ======================================================== */}
      <section id="industries" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Vertical Expertise"
            title="Engineered for High-Stakes"
            highlight="Industry Sectors"
            subtitle="Deep domain architecture tailored to complex compliance, real-time logistics, and high-frequency transactions."
          />

          <IndustriesShowcase />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 06 — FEATURED WORK / PORTFOLIO (#portfolio)      */}
      {/* ======================================================== */}
      <section id="portfolio" className="py-20 md:py-28 relative bg-white border-y border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Case Studies</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-dark">
                Featured Digital{' '}
                <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
                  Transformations
                </span>
              </h2>
            </div>
            <button
              onClick={(e) => scrollToAnchor('contact', e)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-dark hover:text-accent-orange transition-colors"
            >
              Discuss Your Project Requirements
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Large Project Case Study Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioProjects.map((project, idx) => {
              const results = parseJsonSafe<string[]>(project.results, []);
              const techStack = parseJsonSafe<string[]>(project.techStack, []);

              return (
                <div
                  key={project.id}
                  className="editorial-card p-8 sm:p-10 bg-background border border-black/[0.06] flex flex-col justify-between group"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                        {project.industry} // {project.category}
                      </span>
                      <span className="text-xs font-mono text-text-muted">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-brand-dark group-hover:text-accent-orange transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                      {project.description}
                    </p>

                    {/* Problem & Solution Breakdown */}
                    <div className="space-y-3 pt-3 border-t border-black/[0.06]">
                      <div>
                        <div className="text-[10px] font-mono uppercase text-red-600 font-semibold mb-0.5">
                          Business Problem
                        </div>
                        <p className="text-xs text-text-primary line-clamp-2">
                          {project.challenge}
                        </p>
                      </div>
                      <div>
                        <div className="text-[10px] font-mono uppercase text-emerald-700 font-semibold mb-0.5">
                          Engineered Solution
                        </div>
                        <p className="text-xs text-text-primary line-clamp-2">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Verified Result Highlight */}
                    {results.length > 0 && (
                      <div className="p-3.5 rounded-2xl bg-white border border-black/[0.06] text-xs text-brand-dark font-medium flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                        <span>{results[0]}</span>
                      </div>
                    )}

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white border border-black/[0.06] text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/[0.06] mt-6 flex items-center justify-between">
                    <button
                      onClick={() => openProjectModal(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors"
                    >
                      Read Full Case Study Breakdown
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 07 — OUR PROCESS (#process)                      */}
      {/* ======================================================== */}
      <section id="process" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Deterministic Delivery"
            title="Our End-to-End"
            highlight="Engineering Process"
            subtitle="A structured 6-phase agile methodology engineered for technical clarity, transparent sprint milestones, and zero scope ambiguity."
          />

          <InteractiveProcessTimeline />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 08 — WHY ADIMIRE (#why-us)                       */}
      {/* ======================================================== */}
      <section id="why-us" className="py-20 md:py-28 relative bg-white border-y border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Competitive Distinction"
            title="Why Industry Leaders"
            highlight="Partner with Adimire"
            subtitle="We combine surgical technical capabilities with relentless business ownership, serving as long-term technology partners."
          />

          <WhyAdimire />
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 08B — SHARED PLATFORM ARCHITECTURE (#architecture) */}
      {/* ======================================================== */}
      <ArchitectureDiagram />

      {/* ======================================================== */}
      {/* SECTION 09 — INSIGHTS & PERSPECTIVES (#insights)         */}
      {/* ======================================================== */}
      <section id="insights" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Research & Thought Leadership"
            title="Perspectives on Software,"
            highlight="Design & AI Systems"
            subtitle="Architectural whitepapers, UX teardowns, and engineering essays written by practitioners actively building high-scale digital platforms."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.slice(0, 4).map((post) => {
              const tags = parseJsonSafe<string[]>(post.tags, []);

              return (
                <article
                  key={post.id}
                  onClick={() => openArticleModal(post)}
                  className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-4">
                      <span className="px-3 py-1 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1 text-text-muted">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-brand-dark mb-3 group-hover:text-accent-orange transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-background border border-black/[0.06] text-text-muted"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <User className="w-3.5 h-3.5 text-accent-orange" />
                      <span>{post.author}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors">
                      Read Full Article
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 10 — CAREERS & CULTURE (#careers)                */}
      {/* ======================================================== */}
      <section id="careers" className="py-20 md:py-28 relative bg-white border-y border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Join Our Team"
            title="Build Intelligent Platforms with"
            highlight="Adimire Ent"
            subtitle="We are looking for thoughtful engineers, interface designers, and ambitious interns who take pride in writing elegant code."
          />

          {/* Perks Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Laptop, title: 'Modern Engineering Tooling', desc: 'Structured local and cloud development workflows with CI/CD checks and code review.' },
              { icon: Zap, title: 'Autonomy & Ownership', desc: 'Direct project ownership, zero bureaucracy, and engineering-led decision making.' },
              { icon: Heart, title: 'Health & Wellness', desc: 'Comprehensive health coverage for you and your family, plus wellness stipends.' },
              { icon: GraduationCap, title: 'Continuous Learning', desc: 'Annual education stipend for books, conferences, and certifications.' },
            ].map((perk, i) => {
              const Icon = perk.icon;
              return (
                <div key={i} className="editorial-card p-6 bg-background border border-black/[0.06] shadow-subtle-sm">
                  <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-brand-dark mb-1">{perk.title}</h4>
                  <p className="text-xs text-text-muted leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Photo 7 — Team Craft & Culture Spotlight */}
          <div className="mb-16">
            <AnimatedGlassImage
              src="/images/showcase-feature.webp"
              alt="Adimire Engineering Culture and Craft"
              aspectRatio="wide"
              glowColor="amber"
              floatingBadges={[
                {
                  icon: Sparkles,
                  label: 'Human-Centered Digital Craft',
                  sublabel: 'Empowered Developers & Product Designers',
                  position: 'bottom-left',
                },
                {
                  icon: Laptop,
                  label: 'Modern Developer Toolchain',
                  sublabel: 'Next.js 14 • TypeScript • Prisma • Edge',
                  position: 'top-right',
                },
              ]}
            />
          </div>

          {/* Open Roles */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-brand-dark mb-4">Open Positions</h3>
            {careerOpenings.map((role) => (
              <div
                key={role.id}
                className="editorial-card p-6 sm:p-8 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
                      {role.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                      {role.type}
                    </span>
                    {role.experience && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                        {role.experience}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-brand-dark group-hover:text-accent-orange transition-colors">
                    {role.title}
                  </h4>

                  <div className="flex items-center gap-4 text-xs text-text-muted font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-accent-orange" />
                      {role.location}
                    </span>
                  </div>

                  <p className="text-xs text-text-muted line-clamp-2 max-w-xl">
                    {role.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    onClick={() => openJobModal(role)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-brand-dark text-white group-hover:bg-accent-orange transition-all shadow-sm"
                  >
                    Apply Now
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 10B — FREQUENTLY ASKED QUESTIONS (#faq)          */}
      {/* ======================================================== */}
      <FaqSection />

      {/* ======================================================== */}
      {/* SECTION 11 — REQUEST A DEMO (#demo)                      */}
      {/* ======================================================== */}
      <section id="demo" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: What We Cover */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide">
                <Video className="w-3.5 h-3.5 text-accent-orange" />
                <span>Interactive Walkthrough</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-dark leading-tight">
                Experience Our Platforms{' '}
                <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
                  Live in Action.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                See real-time dashboards, floor plan visualizers, automated mandi pricing, and hospital EHR workflows populated with realistic enterprise datasets.
              </p>

              <div className="space-y-4 pt-4 border-t border-black/[0.06]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-brand-dark">Full Admin Console Tour</div>
                    <div className="text-[11px] text-text-muted">Explore granular permissions, audit logs, and role management.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-brand-dark">Custom Workflow Mapping</div>
                    <div className="text-[11px] text-text-muted">Discuss how your existing ERP, payment gateways, and databases connect.</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-background border border-black/[0.04] text-xs font-mono text-text-muted">
                  ⏱ Duration: 30–45 minutes via Google Meet or Zoom. No obligation.
                </div>
              </div>
            </div>

            {/* Right Column: Demo Form */}
            <div className="lg:col-span-7">
              <div className="editorial-card p-6 sm:p-10 bg-white border border-black/[0.08] shadow-subtle-md">
                <DemoRequestForm initialProduct={selectedProduct} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* SECTION 12 — CONTACT (#contact)                          */}
      {/* ======================================================== */}
      <section id="contact" className="py-20 md:py-28 relative bg-white border-t border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Initiate Partnership</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-brand-dark leading-tight">
                Have an Ambitious Idea?{' '}
                <span className="bg-gradient-to-r from-accent-orange to-accent-amber bg-clip-text text-transparent">
                  Let&apos;s Build It.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Tell us about your project requirements, operational challenges, or architectural vision. Our senior engineering solutions team will review your brief and schedule a technical consultation within 24 hours.
              </p>

              <div className="space-y-4 pt-4 border-t border-black/[0.06]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-background border border-black/[0.06] flex items-center justify-center text-accent-orange shrink-0 shadow-sm">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-dark">Confidential NDA Protected</div>
                    <div className="text-[11px] text-text-muted">Your intellectual property and project parameters are 100% confidential.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-background border border-black/[0.06] flex items-center justify-center text-accent-orange shrink-0 shadow-sm">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-dark">Direct Architect Consultation</div>
                    <div className="text-[11px] text-text-muted">Speak directly with senior engineers and solutions architects, not sales intermediaries.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Contact Form */}
            <div className="lg:col-span-7">
              <div className="editorial-card p-6 sm:p-10 bg-background border border-black/[0.08] shadow-subtle-md">
                <LeadForm initialService={selectedService} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global In-Page Detail Modal */}
      <InteractiveDetailModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={modalData}
        onSelectServiceForContact={(name) => setSelectedService(name)}
        onSelectProductForDemo={(name) => setSelectedProduct(name)}
      />
    </div>
  );
}
