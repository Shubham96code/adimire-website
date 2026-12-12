import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';

export default function IndustriesPage() {
  usePageMeta(
    'Target Industries & Sector Architectures',
    'Domain software engineering across Real Estate, Agriculture, Healthcare, Retail Commerce, Hospitality, Education, and Enterprise Finance.'
  );

  const [industries, setIndustries] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/industries')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.industries)) {
          setIndustries(json.industries);
        }
      })
      .catch(() => {
        // Ignore transient network errors
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Building2 className="w-3.5 h-3.5 text-cyan-300" />
            <span>Vertical Engineering Practice</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Industry-Focused Digital{' '}
            <em className="font-serif italic font-normal text-cyan-300">Platforms</em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Every sector faces distinct workflow constraints, connectivity realities, and security requirements. Explore how we structure tailored platforms across seven target verticals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((ind) => {
            const challenges = parseJsonSafe<string[]>(ind.challenges, []);
            const stats = parseJsonSafe<{ label: string; value: string }[]>(ind.stats, []);

            return (
              <div
                key={ind.id}
                className="peach-glass-card rounded-3xl h-full p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 p-3 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 inline-flex items-center justify-center mb-6 group-hover:bg-cyan-400 group-hover:text-[#041122] transition-colors">
                    <DynamicIcon name={ind.icon} className="w-6 h-6" />
                  </div>

                  <h2 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {ind.name}
                  </h2>
                  <p className="text-xs font-semibold text-cyan-300 mb-3">{ind.headline}</p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6 line-clamp-3">
                    {ind.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold">
                      Challenges Addressed
                    </div>
                    {challenges.slice(0, 2).map((c) => (
                      <div key={c} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{c}</span>
                      </div>
                    ))}
                  </div>

                  {stats.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 mb-6 text-center">
                      {stats.slice(0, 2).map((st) => (
                        <div key={st.label}>
                          <div className="font-mono font-bold text-xs text-white">
                            {st.value}
                          </div>
                          <div className="text-[10px] text-slate-300">{st.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-white group-hover:text-cyan-300"
                  >
                    <span>View Industry Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
