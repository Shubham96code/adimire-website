'use client';

import React, { useState } from 'react';
import { Link } from '@/lib/navigation';
import { DynamicIcon } from '@/lib/icons';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ServiceSpec } from '@/data/services-content';

export default function ServicesFilterGrid({
  services,
}: {
  services: ServiceSpec[];
}) {
  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const visible =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-white text-[#0A1628] shadow-sm'
                : 'bg-white/10 text-slate-200 border border-white/20 hover:bg-white/15 hover:border-cyan-300/50 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {visible.map((srv) => (
          <Link
            key={srv.slug}
            href={`/services/${srv.slug}`}
            className="peach-glass-card rounded-3xl h-full p-8 sm:p-9 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-13 h-13 p-3 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-[#041122] transition-colors">
                  <DynamicIcon name={srv.icon} className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 border border-white/15 text-cyan-200">
                  {srv.category}
                </span>
              </div>

              <h2 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-2.5">
                {srv.title}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {srv.shortDesc}
              </p>

              <div className="space-y-2 mb-6">
                {srv.features.slice(0, 3).map((feat) => (
                  <div key={feat} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {srv.techStack.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-cyan-300 min-h-[44px]">
              <span>Explore {srv.title} Details</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
