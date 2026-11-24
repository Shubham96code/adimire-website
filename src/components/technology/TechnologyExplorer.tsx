'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SceneStage3D from '@/components/three/SceneStage3D';
import type { AnySceneVariant } from '@/components/three/SceneStage3DInner';
import NetworkMesh3D from '@/components/three/NetworkMesh3D';
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Layers } from 'lucide-react';

const LAYER_SCENES: AnySceneVariant[] = [
  'web',
  'custom',
  'database',
  'cloud',
  'ai',
  'cybersecurity',
];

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
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technology &amp; Architecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
            Six-Layer Engineering Architecture
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Explore the open-standard technologies, authorization layers, and deployment tooling that power Adimire Ent web platforms and internal software suites.
          </p>
        </div>

        {/* Interactive 3D Layer Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            {STACK_LAYERS.map((layer, idx) => {
              const selected = idx === activeLayer;
              return (
                <button
                  key={layer.name}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    selected
                      ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-md'
                      : 'bg-white text-[#0A1628] border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[10px] font-mono uppercase font-semibold ${
                        selected ? 'text-sky-400' : 'text-[#2563EB]'
                      }`}
                    >
                      {layer.badge}
                    </div>
                    <div className="text-sm font-bold mt-0.5">{layer.name}</div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      selected ? 'text-sky-400' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SceneStage3D
              scene={LAYER_SCENES[activeLayer] || 'web'}
              label={`Stack 3D // ${current.name}`}
              sublabel="Drag to rotate"
              variant="dark"
              heightClass="h-[320px] sm:h-[360px]"
            />

            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-semibold text-[#2563EB]">
                  {current.badge}
                </span>
                <Link
                  href={current.href}
                  className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  Related Service <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <h2 className="text-xl font-bold text-[#0A1628]">{current.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{current.summary}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {current.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-xl bg-slate-100 text-[#0A1628] text-xs font-mono font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Network Topology + Security Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
              Security &amp; Connectivity
            </span>
            <h2 className="text-3xl font-extrabold text-[#0A1628]">
              Security Built Into Every Request Lifecycle
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Authorization checks happen on the server—never only in React UI components. Role updates are locked to administrators, sensitive tokens remain server-side only, and every form validates inputs cleanly.
            </p>
            <div className="space-y-3">
              {[
                'Server-side JWT verification paired with live database user & active status lookup',
                'Row Level Security (RLS) policies on Supabase PostgreSQL schema tables',
                'Honeypot spam protection & IP rate-limiting on public inquiry and registration routes',
                'Strict MIME & file signature checks on career resume uploads',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-[#0A1628]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <NetworkMesh3D className="h-[340px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
