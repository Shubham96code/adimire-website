'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import TiltCard3D from '@/components/ui/TiltCard3D';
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
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-[#0A1628] text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-[#2563EB]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {visible.map((srv) => (
          <TiltCard3D key={srv.slug} className="rounded-3xl">
            <Link
              href={`/services/${srv.slug}`}
              className="editorial-card h-full p-8 sm:p-9 flex flex-col justify-between group"
            >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-13 h-13 p-3 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <DynamicIcon name={srv.icon} className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                  {srv.category}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-2.5">
                {srv.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {srv.shortDesc}
              </p>

              <div className="space-y-2 mb-6">
                {srv.features.slice(0, 3).map((feat) => (
                  <div key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {srv.techStack.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]">
              <span>Explore {srv.title} Details</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
            </Link>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
}
