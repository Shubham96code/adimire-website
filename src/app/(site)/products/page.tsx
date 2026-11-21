import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  Server,
} from 'lucide-react';

export const metadata = {
  title: 'Enterprise Software Products & SaaS Platforms — Adimire Ent',
  description:
    'Turnkey enterprise SaaS platforms: PropSpace Real Estate OS, KisanSetu AgriTech, MedPulse Hospital OS, and DineFlow Cloud POS.',
};

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { priority: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Layers className="w-3.5 h-3.5 text-accent-orange" />
            <span>Software Products & Platforms Division</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Reusable SaaS Suites for{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Rapid Time-to-Market.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Eliminate multi-year custom build cycles. Deploy our battle-tested, modular enterprise software products built with modern UI design and rich administration controls.
          </p>
        </div>

        {/* Product Cards */}
        <div className="space-y-12 mb-20">
          {products.map((p, idx) => {
            const features = parseJsonSafe<{ title: string; desc: string }[]>(p.features, []);
            const metrics = parseJsonSafe<{ label: string; value: string }[]>(p.metrics, []);
            const tech = parseJsonSafe<string[]>(p.techStack, []);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={p.id}
                className="editorial-card p-8 sm:p-12 bg-white border border-black/[0.06] shadow-subtle-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-7 ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
                        {p.category}
                      </span>
                      {p.priority === 1 && (
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          Priority 1 • Flagship Product
                        </span>
                      )}
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mb-2">
                      {p.name}
                    </h2>
                    <p className="text-base font-semibold text-accent-orange mb-4">
                      {p.tagline}
                    </p>
                    <p className="text-sm text-text-muted leading-relaxed mb-6">
                      {p.overview}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {features.slice(0, 4).map((f, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-semibold text-brand-dark">{f.title}: </span>
                            <span className="text-text-muted">{f.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-background border border-black/[0.06] text-text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={`/demo?product=${encodeURIComponent(p.name)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange shadow-sm hover:shadow-orange-soft transition-all"
                      >
                        <Calendar className="w-4 h-4" />
                        Request Live Demo
                      </Link>
                      <Link
                        href={`/products/${p.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-accent-orange transition-colors"
                      >
                        Deep Architecture Specs <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right side: Mockup / Metrics Card */}
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                    <div className="p-6 sm:p-8 rounded-2xl bg-brand-dark text-white shadow-dark-float border-white/10 space-y-6">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-accent-orange font-semibold">
                          Platform Metrics
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400">VERIFIED BENCHMARKS</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {metrics.map((m, i) => (
                          <div key={i} className="p-3.5 rounded-xl bg-white/[0.04] border border-white/5">
                            <div className="text-2xl font-bold font-mono text-white">{m.value}</div>
                            <div className="text-[11px] text-text-light-muted mt-1">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 text-[11px] font-mono text-text-light-muted flex items-center justify-between">
                        <span>Architecture: Microservices</span>
                        <span className="text-accent-orange font-semibold">PostgreSQL</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
