import React from 'react';
import prisma from '@/lib/prisma';
import { Award, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { parseJsonSafe } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminPortfolioPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-dark">Portfolio & Case Studies CMS</h1>
          <p className="text-xs text-text-muted mt-1 font-mono">
            Featured digital transformations, client achievements, and engineering case studies.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
          {projects.length} Case Studies Published
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => {
          const results = parseJsonSafe<string[]>(proj.results, []);
          const techStack = parseJsonSafe<string[]>(proj.techStack, []);

          return (
            <div
              key={proj.id}
              className="editorial-card p-6 sm:p-7 bg-white border border-black/[0.06] shadow-subtle-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-accent-orange font-semibold">
                    {proj.industry} • {proj.category}
                  </span>
                  <span className="text-xs font-mono text-text-muted">Client: {proj.clientName}</span>
                </div>

                <h3 className="text-xl font-bold text-brand-dark">{proj.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                  {proj.description}
                </p>

                {results.length > 0 && (
                  <div className="p-3 rounded-xl bg-background border border-black/[0.04] text-xs text-brand-dark flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                    <span>{results[0]}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-background border border-black/[0.06] text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] mt-4 flex items-center justify-between text-xs">
                <span className="font-mono text-text-muted">Slug: /{proj.slug}</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Live on Public Site
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
