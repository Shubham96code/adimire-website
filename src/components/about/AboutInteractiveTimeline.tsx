'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PHASES = [
  {
    step: '01',
    title: 'Discovery & Data Modeling',
    badge: 'Phase 01 • Foundation',
    desc: 'We audit operational constraints, define normalized relational schemas (PostgreSQL / Prisma), and establish role boundaries before writing UI code.',
  },
  {
    step: '02',
    title: 'Server-Enforced RBAC & APIs',
    badge: 'Phase 02 • Security Core',
    desc: 'Every endpoint is validated with strict Zod schemas, bcrypt password hashing, rate limiting, and middleware role checks across ADMIN, EDITOR, and CLIENT.',
  },
  {
    step: '03',
    title: 'Interactive UI & Frontend Craft',
    badge: 'Phase 03 • Experience',
    desc: 'Responsive interfaces, smooth motion choreography, and accessible layout clarity engineered across mobile and desktop viewports.',
  },
  {
    step: '04',
    title: 'Continuous CI/CD & Full Ownership',
    badge: 'Phase 04 • Production',
    desc: 'Clean Git workflows, automated type verification, and documented client ownership of source code, migrations, and deployment architecture.',
  },
];

export default function AboutInteractiveTimeline() {
  const [active, setActive] = useState(0);
  const current = PHASES[active];

  return (
    <section className="peach-glass-card rounded-3xl p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300">
            Vision &amp; Execution Lifecycle
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
            How Adimire Translates Strategy into{' '}
            <em className="font-serif italic font-normal text-cyan-300">Production</em>{' '}
            Systems
          </h2>

          <div className="space-y-2.5 pt-2">
            {PHASES.map((phase, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`w-full min-h-[44px] text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                    selected
                      ? 'bg-cyan-400/15 text-white border-cyan-300/60 shadow-[0_12px_30px_-10px_rgba(56,189,248,0.3)]'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10 hover:border-cyan-400/40'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[10px] font-mono uppercase font-semibold ${
                        selected ? 'text-cyan-200' : 'text-cyan-300'
                      }`}
                    >
                      {phase.badge}
                    </div>
                    <div className="text-sm font-semibold mt-0.5">{phase.title}</div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      selected ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#040D1E]/90 border border-cyan-400/25 text-white p-8 space-y-3 shadow-inner">
          <div className="text-xs font-mono text-cyan-300">{current.badge}</div>
          <h3 className="text-xl font-semibold text-white">{current.title}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
        </div>
      </div>
    </section>
  );
}
