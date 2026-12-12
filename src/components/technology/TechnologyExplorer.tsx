'use client';

import React, { useState } from 'react';
import { Link } from '@/lib/navigation';
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';

const STACK_LAYERS = [
  {
    name: 'Frontend & Interactive UI',
    badge: 'Layer 01 • Presentation',
    summary:
      'Accessible React Server Components, App Router caching, Tailwind design tokens, and selective 3D WebGL with reduced-motion fallbacks.',
    tools: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion', 'GSAP'],
    href: '/services/web-development',
  },
  {
    name: 'API & Application Core',
    badge: 'Layer 02 • Domain Logic',
    summary:
      'Modular TypeScript route handlers paired with strict Zod input schemas, rate limiting, and structured audit trail logging.',
    tools: ['Node.js', 'Next.js Route Handlers', 'Zod Validation', 'Python FastAPI', 'REST / WebSockets'],
    href: '/services/custom-software',
  },
  {
    name: 'Database & Persistence',
    badge: 'Layer 03 • Relational Data',
    summary:
      'Cleanly indexed relational models using Prisma ORM alongside full Supabase PostgreSQL DDL migrations and Row Level Security.',
    tools: ['PostgreSQL', 'Prisma ORM', 'Supabase RLS', 'SQLite (Local / Prototype)', 'pgvector'],
    href: '/services/saas-development',
  },
  {
    name: 'Cloud & CI/CD Delivery',
    badge: 'Layer 04 • Infrastructure',
    summary:
      'Automated builds, branch preview links, Docker portability, and strict environment-variable separation for secrets.',
    tools: ['Vercel Edge', 'GitHub Actions', 'Docker', 'AWS / GCP', 'Terraform', 'Nginx'],
    href: '/services/devops',
  },
  {
    name: 'AI & Structured Retrieval',
    badge: 'Layer 05 • Intelligence',
    summary:
      'Citation-grounded Retrieval-Augmented Generation (RAG) workflows and deterministic JSON extraction with human-in-the-loop gates.',
    tools: ['LangChain', 'Open-Weight & Cloud LLMs', 'Vector Indexing', 'PII Scrubbing'],
    href: '/services/ai-ml',
  },
  {
    name: 'Identity & Authorization',
    badge: 'Layer 06 • Zero-Trust Security',
    summary:
      'HttpOnly signed JWT cookies, bcrypt password hashing (cost 12), Edge middleware guards, and strict 3-tier RBAC.',
    tools: ['Jose JWT', 'Bcryptjs', 'Edge Middleware', 'Supabase Auth', 'Magic-Byte Upload Validation'],
    href: '/services/cloud-computing',
  },
];

export default function TechnologyExplorer() {
  const [activeLayer, setActiveLayer] = useState(0);
  const current = STACK_LAYERS[activeLayer];

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Cpu className="w-3.5 h-3.5 text-cyan-300" />
            <span>Technology &amp; Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Six-Layer{' '}
            <em className="font-serif italic font-normal text-cyan-300">Engineering</em>{' '}
            Architecture
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Explore the open-standard technologies, authorization layers, and deployment tooling that power Adimire Ent web platforms and internal software suites.
          </p>
        </div>

        {/* Interactive Layer Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            {STACK_LAYERS.map((layer, idx) => {
              const selected = idx === activeLayer;
              return (
                <button
                  key={layer.name}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`w-full min-h-[44px] text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    selected
                      ? 'bg-cyan-400/15 text-white border-cyan-300/60 shadow-[0_12px_30px_-10px_rgba(56,189,248,0.28)]'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10 hover:border-cyan-400/40'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[10px] font-mono uppercase font-semibold ${
                        selected ? 'text-cyan-200' : 'text-cyan-300'
                      }`}
                    >
                      {layer.badge}
                    </div>
                    <div className="text-sm font-semibold mt-0.5">{layer.name}</div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      selected ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="peach-glass-card rounded-3xl p-7 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-cyan-300">
                  {current.badge}
                </span>
                <Link
                  href={current.href}
                  className="text-xs font-semibold text-cyan-300 hover:underline inline-flex items-center gap-1 min-h-[44px]"
                >
                  Related Service <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <h2 className="text-2xl font-semibold text-white">{current.name}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{current.summary}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {current.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-xl bg-white/10 border border-white/15 text-slate-100 text-xs font-mono font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              Security &amp; Connectivity
            </span>
            <h2 className="text-3xl font-light text-white tracking-tight">
              Security Built Into Every{' '}
              <em className="font-serif italic font-normal text-cyan-300">Request</em>{' '}
              Lifecycle
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Authorization checks happen on the server—never only in React UI components. Role updates are locked to administrators, sensitive tokens remain server-side only, and every form validates inputs cleanly.
            </p>
            <div className="space-y-3">
              {[
                'Server-side JWT verification paired with live database user & active status lookup',
                'Row Level Security (RLS) policies on Supabase PostgreSQL schema tables',
                'Honeypot spam protection & IP rate-limiting on public inquiry and registration routes',
                'Strict MIME & file signature checks on career resume uploads',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 peach-glass-card rounded-3xl p-8 space-y-4">
            <ShieldCheck className="w-8 h-8 text-cyan-300" />
            <h3 className="text-xl font-semibold text-white">Defense-in-Depth Architecture</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every API route validates session JWTs, role scopes (`ADMIN`, `EDITOR`, `CLIENT`), input Zod schemas, and rate limits before reaching PostgreSQL / Prisma.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
