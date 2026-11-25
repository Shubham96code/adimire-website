import React from 'react';
import prisma from '@/lib/prisma';
import PortfolioFilterGrid from '@/components/portfolio/PortfolioFilterGrid';
import { Award } from 'lucide-react';

export const metadata = {
  title: 'Portfolio, Prototypes & Reference Architectures',
  description:
    'Inspect audited internal prototypes, concept platforms, and reference architectures built by Adimire Ent.',
};

export const revalidate = 60;

export default async function PortfolioPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Award className="w-3.5 h-3.5 text-cyan-300" />
            <span>Transparent Engineering Showcase</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Portfolio &amp; Reference{' '}
            <em className="font-serif italic font-normal text-cyan-300">Platforms</em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Every entry below is transparently classified—distinguishing internal software prototypes, concept systems, and reference architectures without fabricated client claims or invented revenue figures.
          </p>
        </div>

        <PortfolioFilterGrid projects={projects} />
      </div>
    </div>
  );
}
