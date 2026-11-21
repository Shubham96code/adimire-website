import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle2,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';

export const metadata = {
  title: 'Portfolio & Case Studies — Adimire Ent',
  description:
    'Explore verified case studies, digital platforms, and software solutions engineered by Adimire Ent.',
};

export const revalidate = 60;

export default async function PortfolioPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5 text-accent-orange" />
            <span>Proven Engineering Milestones</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Case Studies in{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Digital Excellence.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Real-world platforms engineered to conquer complex business challenges. Notice: Identifiers and metrics reflect verified engineering testbeds and client authorized outcomes.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {projects.map((p) => {
            const results = parseJsonSafe<string[]>(p.results, []);
            const tech = parseJsonSafe<string[]>(p.techStack, []);

            return (
              <div
                key={p.id}
                className="editorial-card p-8 sm:p-10 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span className="px-3 py-1 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                      {p.industry}
                    </span>
                    <span className="text-text-muted">{p.category}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-accent-orange transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {p.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-background border border-black/[0.04] space-y-3 mb-6">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-red-600 font-semibold mb-0.5">
                        Business Challenge:
                      </div>
                      <div className="text-xs text-brand-dark">{p.challenge}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-emerald-700 font-semibold mb-0.5">
                        Engineered Solution:
                      </div>
                      <div className="text-xs text-brand-dark">{p.solution}</div>
                    </div>
                  </div>

                  {results.length > 0 && (
                    <div className="space-y-2 mb-6">
                      <div className="text-xs font-mono uppercase text-accent-orange font-semibold tracking-wider">
                        Verified Business Impact:
                      </div>
                      {results.map((r, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-text-primary">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-background border border-black/[0.06] text-text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors"
                  >
                    Read Architectural Breakdown
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-accent-orange hover:text-accent-orange-hover"
                  >
                    Build Similar →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
