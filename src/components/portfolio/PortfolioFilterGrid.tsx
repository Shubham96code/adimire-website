'use client';

import React, { useState } from 'react';
import { Link } from '@/lib/navigation';
import AppImage from '@/components/ui/AppImage';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';

export interface PortfolioProjectItem {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  projectType: string;
  status: string;
  category: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  results: string | string[];
  techStack: string | string[];
  screenshots: string | string[];
  liveUrl: string | null;
}

const TYPE_LABELS: Record<string, string> = {
  INTERNAL_PROTOTYPE: 'Internal Prototype',
  CONCEPT_PLATFORM: 'Concept Platform',
  REFERENCE_ARCHITECTURE: 'Reference Architecture',
  CLIENT_WORK: 'Client Work',
};

export default function PortfolioFilterGrid({
  projects,
}: {
  projects: PortfolioProjectItem[];
}) {
  const types = ['ALL', 'INTERNAL_PROTOTYPE', 'CONCEPT_PLATFORM', 'REFERENCE_ARCHITECTURE'];
  const [selectedType, setSelectedType] = useState('ALL');

  const filtered =
    selectedType === 'ALL'
      ? projects
      : projects.filter((p) => p.projectType === selectedType);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedType === t
                ? 'bg-white text-[#0A1628] shadow-sm'
                : 'bg-white/10 text-slate-200 border border-white/20 hover:bg-white/15 hover:border-cyan-300/50 hover:text-white'
            }`}
          >
            {t === 'ALL' ? 'All Engineering Work' : TYPE_LABELS[t] || t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((p) => {
          const highlights = parseJsonSafe<string[]>(p.results, []);
          const tech = parseJsonSafe<string[]>(p.techStack, []);
          const screenshots = parseJsonSafe<string[]>(p.screenshots, []);
          const cover = screenshots[0] || '/images/modern-architecture.webp';

          return (
            <div
              key={p.id}
              className="peach-glass-card rounded-3xl h-full overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/9] w-full bg-[#040B18] overflow-hidden">
                  <AppImage
                    src={cover}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#050D1E]/90 border border-white/20 text-white text-[10px] font-mono font-semibold">
                      {TYPE_LABELS[p.projectType] || p.projectType}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/40 backdrop-blur-md text-cyan-200 text-[10px] font-mono font-semibold">
                      {p.status}
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-300 font-semibold">{p.industry}</span>
                    <span className="text-slate-300">{p.category}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                      {p.title}
                    </h2>
                    <p className="text-xs font-mono text-slate-400 mb-3">
                      Classification: {p.clientName}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 text-xs">
                    <div>
                      <span className="font-mono uppercase text-[10px] font-bold text-rose-300 block">
                        Problem Space
                      </span>
                      <span className="text-slate-200">{p.challenge}</span>
                    </div>
                    <div>
                      <span className="font-mono uppercase text-[10px] font-bold text-cyan-300 block">
                        Engineered Architecture
                      </span>
                      <span className="text-slate-200">{p.solution}</span>
                    </div>
                  </div>

                  {highlights.length > 0 && (
                    <div className="space-y-1.5">
                      {highlights.slice(0, 3).map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 sm:px-8 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-white group-hover:text-cyan-300"
                >
                  <span>Full Architecture Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {p.liveUrl && (
                  <Link
                    href={p.liveUrl}
                    className="inline-flex items-center gap-1 min-h-[44px] text-xs font-semibold text-cyan-300 hover:underline"
                  >
                    <span>Live Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
