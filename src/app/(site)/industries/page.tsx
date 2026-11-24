import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import Industries3DShowcase from '@/components/industries/Industries3DShowcase';
import TiltCard3D from '@/components/ui/TiltCard3D';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

export const metadata = {
  title: 'Target Industries & Sector Architectures',
  description:
    'Domain software engineering across Real Estate, Agriculture, Healthcare, Retail Commerce, Hospitality, Education, and Enterprise Finance.',
};

export const revalidate = 60;

export default async function IndustriesPage() {
  const industries = await prisma.industry.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Vertical Engineering Practice</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
            Industry-Focused Digital Platforms
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Every sector faces distinct workflow constraints, connectivity realities, and security requirements. Explore how we structure tailored platforms across seven target verticals.
          </p>
        </div>

        <Industries3DShowcase />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((ind) => {
            const challenges = parseJsonSafe<string[]>(ind.challenges, []);
            const stats = parseJsonSafe<{ label: string; value: string }[]>(ind.stats, []);

            return (
              <TiltCard3D key={ind.id} className="rounded-3xl">
                <div
                  className="editorial-card h-full p-8 flex flex-col justify-between group"
                >
                <div>
                  <div className="w-13 h-13 p-3 rounded-2xl bg-blue-50 text-[#2563EB] inline-flex items-center justify-center mb-6 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                    <DynamicIcon name={ind.icon} className="w-6 h-6" />
                  </div>

                  <h2 className="text-xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2">
                    {ind.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#2563EB] mb-3">{ind.headline}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6 line-clamp-3">
                    {ind.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-500 font-semibold">
                      Challenges Addressed
                    </div>
                    {challenges.slice(0, 2).map((c) => (
                      <div key={c} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{c}</span>
                      </div>
                    ))}
                  </div>

                  {stats.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/70 mb-6 text-center">
                      {stats.slice(0, 2).map((st) => (
                        <div key={st.label}>
                          <div className="font-mono font-bold text-xs text-[#0A1628]">
                            {st.value}
                          </div>
                          <div className="text-[10px] text-slate-500">{st.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]"
                  >
                    <span>View Industry Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </div>
  );
}
