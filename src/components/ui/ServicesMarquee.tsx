'use client';

import React from 'react';
import { Link } from '@/lib/navigation';
import { SERVICES_CATALOG } from '@/data/services-content';
import { DynamicIcon } from '@/lib/icons';
import { ArrowUpRight } from 'lucide-react';

/**
 * Infinite horizontal glowing cyan marquee strip linking directly to each service specification.
 * Pauses on hover/focus-within and automatically collapses into a static wrapping flex list under reduced motion.
 */
export default function ServicesMarquee() {
  return (
    <div className="marquee-container relative w-full overflow-hidden py-6 border-y border-cyan-400/15 bg-[#040B18]/45 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050C1B] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050C1B] to-transparent z-10" />

      <div className="marquee-track items-center gap-4 px-4">
        {SERVICES_CATALOG.map((srv) => (
          <Link
            key={`primary-${srv.slug}`}
            href={`/services/${srv.slug}`}
            className="inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-full bg-[#071428]/85 border border-cyan-400/35 text-sm font-medium text-slate-100 hover:text-white hover:border-cyan-300/80 shadow-[0_0_24px_-8px_rgba(56,189,248,0.45)] transition-all shrink-0 group"
          >
            <DynamicIcon name={srv.icon} className="w-4 h-4 text-cyan-300 shrink-0" />
            <span className="whitespace-nowrap">{srv.title}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        ))}

        {/* Duplicate strip purely for seamless loop; hidden from screen readers and keyboard focus */}
        <div className="hidden motion-safe:flex items-center gap-4 shrink-0" aria-hidden="true">
          {SERVICES_CATALOG.map((srv) => (
            <Link
              key={`dup-${srv.slug}`}
              href={`/services/${srv.slug}`}
              tabIndex={-1}
              className="inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-full bg-[#071428]/85 border border-cyan-400/35 text-sm font-medium text-slate-100 hover:text-white hover:border-cyan-300/80 shadow-[0_0_24px_-8px_rgba(56,189,248,0.45)] transition-all shrink-0 group"
            >
              <DynamicIcon name={srv.icon} className="w-4 h-4 text-cyan-300 shrink-0" />
              <span className="whitespace-nowrap">{srv.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300/80" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
