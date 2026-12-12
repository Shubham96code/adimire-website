'use client';

import React, { useState } from 'react';
import { Link } from '@/lib/navigation';
import LeadForm from '@/components/forms/LeadForm';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import type { ServiceSpec } from '@/data/services-content';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
  Sparkles,
} from 'lucide-react';

interface RelatedProject {
  id: string;
  slug: string;
  title: string;
  projectType: string;
  status: string;
  industry: string;
  description: string;
  techStack: string | string[];
}

interface ServiceDetailLayoutsProps {
  service: ServiceSpec;
  relatedProjects: RelatedProject[];
}

export default function ServiceDetailLayouts({
  service,
  relatedProjects,
}: ServiceDetailLayoutsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const variant = service.layoutVariant;

  const isCenteredHero = variant === 'ai-pipeline' || variant === 'ux-craft';
  const isDarkHero = variant === 'cloud-topology' || variant === 'devops-matrix';

  return (
    <div className="py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Back Breadcrumb */}
        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>
        </div>

        {/* ============================================================ */}
        {/* 1. DISTINCT PER-SERVICE HERO LAYOUT                          */}
        {/* ============================================================ */}
        {isDarkHero ? (
          <section className="peach-glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
                  <DynamicIcon name={service.icon} className="w-3.5 h-3.5 text-cyan-300" />
                  <span>{service.category} • Infrastructure Architecture</span>
                </span>
                <h1 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight">
                  {service.title}
                </h1>
                <p className="text-base sm:text-lg text-cyan-200 font-medium">{service.tagline}</p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {service.fullDesc}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="#service-inquiry"
                    className="min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Discuss Infrastructure Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/technology"
                    className="min-h-[44px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/20 inline-flex items-center transition-colors"
                  >
                    Inspect Stack Blueprint
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-3xl p-7 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                  Architecture Overview
                </div>
                <div className="space-y-2.5">
                  {service.deliverables.slice(0, 4).map((deliv) => (
                    <div key={deliv} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : isCenteredHero ? (
          <section className="space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>{service.category}</span>
              </span>
              <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-xl text-cyan-200 font-medium">
                {service.tagline}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {service.fullDesc}
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 peach-glass-card rounded-3xl p-7 space-y-4">
                <h2 className="text-sm font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  Key Deliverables
                </h2>
                <div className="space-y-3">
                  {service.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6 peach-glass-card rounded-3xl p-7 space-y-4">
                <h2 className="text-sm font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  Core Engineering Focus
                </h2>
                <div className="space-y-3">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
                <DynamicIcon name={service.icon} className="w-3.5 h-3.5 text-cyan-300" />
                <span>{service.category}</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-cyan-200 font-medium">
                {service.tagline}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {service.fullDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#service-inquiry"
                  className="min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Request Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/portfolio"
                  className="min-h-[44px] px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center transition-colors"
                >
                  View Portfolio Work
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 peach-glass-card rounded-3xl p-7 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                Core Deliverables
              </div>
              <div className="space-y-3">
                {service.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 2. BUSINESS PROBLEMS & APPROACH                              */}
        {/* ============================================================ */}
        {variant === 'ai-pipeline' || variant === 'saas-multi-tenant' ? (
          <section className="peach-glass-card rounded-3xl p-8 sm:p-12 space-y-10">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300">
                Problem → Engineering Pattern
              </span>
              <h2 className="text-2xl sm:text-3xl font-light text-white mt-1">
                Challenges Addressed &amp; Architectural Safeguards
              </h2>
            </div>

            <div className="space-y-4">
              {service.businessProblems.map((prob, idx) => {
                const matchApproach = service.approachSteps[idx % service.approachSteps.length];
                return (
                  <div
                    key={prob.title}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-2xl bg-white/5 border border-white/15 items-center"
                  >
                    <div className="lg:col-span-6 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold text-rose-300 uppercase">
                        <AlertTriangle className="w-3.5 h-3.5" /> Operational Challenge
                      </div>
                      <h3 className="text-base font-semibold text-white">{prob.title}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{prob.desc}</p>
                    </div>
                    <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-6 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-300 uppercase">
                        <ShieldCheck className="w-3.5 h-3.5" /> Adimire Approach
                      </div>
                      <h3 className="text-base font-semibold text-white">{matchApproach.title}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{matchApproach.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="peach-glass-card rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-400/15 border border-rose-400/30 text-rose-300">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold text-white">Common Business Problems</h2>
              </div>
              <div className="space-y-4">
                {service.businessProblems.map((p) => (
                  <div key={p.title} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-sm font-semibold text-white mb-1">{p.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="peach-glass-card rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                  <Layers className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold text-white">Our Engineering Approach</h2>
              </div>
              <div className="space-y-4">
                {service.approachSteps.map((a) => (
                  <div key={a.title} className="p-4 rounded-2xl bg-cyan-400/10 border border-cyan-400/20">
                    <h3 className="text-sm font-semibold text-white mb-1">{a.title}</h3>
                    <p className="text-xs text-slate-200 leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 3. TECHNOLOGY STACK & DELIVERABLES                           */}
        {/* ============================================================ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 peach-glass-card rounded-3xl p-8 space-y-5">
            <div className="flex items-center gap-2.5 text-cyan-300 text-xs font-mono uppercase font-semibold">
              <Terminal className="w-4 h-4" />
              <span>Technology Stack</span>
            </div>
            <h2 className="text-2xl font-light text-white">Core Tools &amp; Standards</h2>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="pt-4 border-t border-white/15 space-y-2">
              <div className="text-xs font-mono text-cyan-300 uppercase font-semibold">
                Included Deliverables
              </div>
              {service.deliverables.map((del) => (
                <div key={del} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. DEVELOPMENT PROCESS & USE CASES */}
          <div className="lg:col-span-7 space-y-8">
            <div className="peach-glass-card rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-2.5 text-cyan-300 text-xs font-mono uppercase font-semibold">
                <Workflow className="w-4 h-4" />
                <span>Development Process</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.processSteps.map((step) => (
                  <div
                    key={step.phase}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5"
                  >
                    <span className="text-[11px] font-mono font-bold text-cyan-300">
                      PHASE {step.phase}
                    </span>
                    <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="peach-glass-card rounded-3xl p-8 space-y-4">
              <h2 className="text-lg font-semibold text-white">Target Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.useCases.map((uc) => (
                  <div key={uc.title} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-xs font-semibold text-white mb-1">{uc.title}</h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed">{uc.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. RELEVANT AUDITED PORTFOLIO PROJECTS                       */}
        {/* ============================================================ */}
        {relatedProjects.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300">
                  Reference Work
                </span>
                <h2 className="text-2xl font-light text-white mt-1">
                  Related Internal Prototypes &amp; Architectures
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="text-xs font-semibold text-cyan-300 hover:underline min-h-[44px] inline-flex items-center"
              >
                View All Portfolio →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => {
                const tech = parseJsonSafe<string[]>(proj.techStack, []);
                return (
                  <Link
                    key={proj.id}
                    href={`/portfolio/${proj.slug}`}
                    className="peach-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/15 text-cyan-200 border border-cyan-400/30 font-semibold">
                          {proj.projectType.replace(/_/g, ' ')}
                        </span>
                        <span className="text-slate-300">{proj.industry}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 mb-2">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 border border-white/10 text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1 min-h-[44px]">
                      Inspect Project Details <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* 6. SERVICE FAQS                                              */}
        {/* ============================================================ */}
        <section className="max-w-3xl mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-light text-white">
              Frequently Asked{' '}
              <em className="font-serif italic font-normal text-cyan-300">Questions</em>
            </h2>
          </div>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="peach-glass rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full min-h-[44px] px-6 py-4 flex items-center justify-between text-left text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-cyan-300 transition-transform shrink-0 ml-3 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/* 7. SERVICE CONTACT CTA + INQUIRY FORM                        */}
        {/* ============================================================ */}
        <section id="service-inquiry" className="max-w-3xl mx-auto pt-4 scroll-mt-28">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Start a{' '}
              <em className="font-serif italic font-normal text-cyan-300">{service.title}</em>{' '}
              Discussion
            </h2>
            <p className="text-sm text-slate-300">
              Share your requirements below to connect directly with our engineering team.
            </p>
          </div>
          <LeadForm initialService={service.title} source={`service_${service.slug}`} />
        </section>
      </div>
    </div>
  );
}
