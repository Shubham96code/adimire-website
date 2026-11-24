'use client';

import React, { useState } from 'react';
import SceneStage3D from '@/components/three/SceneStage3D';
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
    title: 'Interactive 3D & Interface Craft',
    badge: 'Phase 03 • Experience',
    desc: 'Lazy-loaded WebGL visualizations, smooth motion choreography, and responsive light-first editorial interfaces engineered for zero layout clutter.',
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
    <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
            Vision &amp; Execution Lifecycle
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
            How Adimire Translates Strategy into Production Systems
          </h2>

          <div className="space-y-2.5 pt-2">
            {PHASES.map((phase, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                    selected
                      ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-md'
                      : 'bg-slate-50 text-[#0A1628] border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[10px] font-mono uppercase font-semibold ${
                        selected ? 'text-sky-400' : 'text-[#2563EB]'
                      }`}
                    >
                      {phase.badge}
                    </div>
                    <div className="text-sm font-bold mt-0.5">{phase.title}</div>
                    {selected && (
                      <p className="text-xs text-slate-300 leading-relaxed mt-2">
                        {phase.desc}
                      </p>
                    )}
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      selected ? 'text-sky-400' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6">
          <SceneStage3D
            scene="vision"
            label={`3D Vision Prism // ${current.badge}`}
            sublabel="Drag to inspect"
            variant="dark"
            heightClass="h-[340px] sm:h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}
