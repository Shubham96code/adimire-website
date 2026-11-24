'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import TiltCard3D from '@/components/ui/TiltCard3D';
import SceneStage3D from '@/components/three/SceneStage3D';
import { mapPortfolioToScene } from '@/components/three/scene-mapper';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, Box, CheckCircle2, ExternalLink } from 'lucide-react';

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
  results: string;
  techStack: string;
  screenshots: string;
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
  const [previewSlug, setPreviewSlug] = useState(projects[0]?.slug || '');

  const filtered =
    selectedType === 'ALL'
      ? projects
      : projects.filter((p) => p.projectType === selectedType);

  const previewProject =
    projects.find((p) => p.slug === previewSlug) || filtered[0] || projects[0];

  const previewScene = previewProject
    ? mapPortfolioToScene(
        previewProject.slug,
        previewProject.industry,
        previewProject.category
      )
    : 'web';

  return (
    <div className="space-y-12">
      {/* Interactive 3D Blueprint Preview Stage */}
      {previewProject && (
        <div className="rounded-3xl bg-[#0A1628] text-white p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-mono font-semibold">
                <Box className="w-3.5 h-3.5" />
                <span>Interactive 3D Project Blueprint</span>
              </div>
              <h2 className="text-2xl font-extrabold leading-tight">
                {previewProject.title}
              </h2>
              <div className="text-xs font-mono text-sky-300">
                {TYPE_LABELS[previewProject.projectType] || previewProject.projectType} • {previewProject.industry}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {previewProject.description}
              </p>
              <div className="pt-1 flex flex-wrap gap-2">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPreviewSlug(p.slug)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                      previewProject.slug === p.slug
                        ? 'bg-[#2563EB] text-white border-sky-400'
                        : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
                    }`}
                  >
                    {p.title.split('—')[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <SceneStage3D
                scene={previewScene}
                label={`3D Model // ${previewProject.industry}`}
                sublabel="Drag to rotate"
                variant="dark"
                heightClass="h-[280px] sm:h-[320px]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSelectedType(t)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedType === t
                ? 'bg-[#0A1628] text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-[#2563EB]'
            }`}
          >
            {t === 'ALL' ? 'All Engineering Work' : TYPE_LABELS[t] || t}
          </button>
        ))}
      </div>

      {/* Interactive Tilt Depth Portfolio Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((p) => {
          const highlights = parseJsonSafe<string[]>(p.results, []);
          const tech = parseJsonSafe<string[]>(p.techStack, []);
          const screenshots = parseJsonSafe<string[]>(p.screenshots, []);
          const cover = screenshots[0] || '/images/modern-architecture.webp';

          return (
            <TiltCard3D key={p.id} className="rounded-3xl">
              <div
                onMouseEnter={() => setPreviewSlug(p.slug)}
                className="editorial-card h-full overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={cover}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#0A1628]/90 text-white text-[10px] font-mono font-semibold">
                        {TYPE_LABELS[p.projectType] || p.projectType}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[#2563EB] text-[10px] font-mono font-semibold">
                        {p.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewSlug(p.slug);
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#0A1628]/85 hover:bg-[#2563EB] text-white text-[10px] font-mono font-semibold backdrop-blur-sm transition-colors"
                    >
                      Inspect 3D Model
                    </button>
                  </div>

                  <div className="p-7 sm:p-8 space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#2563EB] font-semibold">{p.industry}</span>
                      <span className="text-slate-500">{p.category}</span>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2">
                        {p.title}
                      </h2>
                      <p className="text-xs font-mono text-slate-500 mb-3">
                        Classification: {p.clientName}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2.5 text-xs">
                      <div>
                        <span className="font-mono uppercase text-[10px] font-bold text-rose-600 block">
                          Problem Space
                        </span>
                        <span className="text-slate-700">{p.challenge}</span>
                      </div>
                      <div>
                        <span className="font-mono uppercase text-[10px] font-bold text-[#2563EB] block">
                          Engineered Architecture
                        </span>
                        <span className="text-slate-700">{p.solution}</span>
                      </div>
                    </div>

                    {highlights.length > 0 && (
                      <div className="space-y-1.5">
                        {highlights.slice(0, 3).map((h) => (
                          <div key={h} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 sm:px-8 py-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]"
                  >
                    <span>Full Architecture Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {p.liveUrl && (
                    <Link
                      href={p.liveUrl}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </TiltCard3D>
          );
        })}
      </div>
    </div>
  );
}
