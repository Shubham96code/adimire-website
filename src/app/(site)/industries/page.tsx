import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

export const metadata = {
  title: 'Industry Verticals & Sector Solutions — Adimire Ent',
  description:
    'Tailored digital platforms for Real Estate, Agriculture, Healthcare, Retail, Hospitality, Education, and FinTech.',
};

export const revalidate = 60;

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-accent-orange" />
            <span>Industry-Specific Solutions Division</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Vertical Solutions for{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Target Industries.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Every sector has unique data constraints, compliance rules, and operational friction. We build purpose-crafted digital platforms that solve vertical problems at the source.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {industries.map((ind) => {
            const challenges = parseJsonSafe<string[]>(ind.challenges, []);
            const stats = parseJsonSafe<{ label: string; value: string }[]>(ind.stats, []);

            return (
              <div
                key={ind.id}
                className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-sm">
                    <DynamicIcon name={ind.icon} className="w-7 h-7" />
                  </div>

                  <h3 className="text-2xl font-bold text-brand-dark mb-2 group-hover:text-accent-orange transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-sm font-semibold text-accent-orange mb-3">
                    {ind.headline}
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed mb-6 line-clamp-3">
                    {ind.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-mono uppercase text-text-muted font-semibold">
                      Key Bottlenecks Solved:
                    </div>
                    {challenges.slice(0, 2).map((c, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-brand-dark">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{c}</span>
                      </div>
                    ))}
                  </div>

                  {stats.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-background border border-black/[0.04] mb-6 text-center">
                      {stats.slice(0, 2).map((st, i) => (
                        <div key={i}>
                          <div className="font-mono font-bold text-sm text-brand-dark">{st.value}</div>
                          <div className="text-[10px] text-text-muted">{st.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors"
                  >
                    View Industry Blueprint
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
