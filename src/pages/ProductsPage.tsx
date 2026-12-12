import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
} from 'lucide-react';

export default function ProductsPage() {
  usePageMeta(
    'Enterprise Software Products & SaaS Platforms — Adimire Ent',
    'Turnkey enterprise SaaS platforms: PropSpace Real Estate OS, KisanSetu AgriTech, MedPulse Hospital OS, and DineFlow Cloud POS.'
  );

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.products)) {
          setProducts(json.products);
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
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold tracking-wide mb-4">
            <Layers className="w-3.5 h-3.5 text-cyan-300" />
            <span>Internal Platform Prototypes & Suites</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-light text-white leading-tight tracking-tight">
            Modular SaaS Accelerators for{' '}
            <em className="font-serif italic font-normal text-cyan-300">
              Domain Workflows.
            </em>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Internal reference platforms and modular blueprints designed to accelerate custom enterprise builds with clean RBAC, PostgreSQL schemas, and structured APIs.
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
                className="peach-glass-card rounded-3xl p-8 sm:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-7 ${isEven ? '' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                        {p.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-slate-200 border border-white/15">
                        Internal Prototype / Accelerator
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-light text-white mb-2">
                      {p.name}
                    </h2>
                    <p className="text-base font-medium text-cyan-200 mb-4">
                      {p.tagline}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {p.overview}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {features.slice(0, 4).map((f, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                          <div className="text-xs">
                            <span className="font-semibold text-white">{f.title}: </span>
                            <span className="text-slate-300">{f.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-8">
                      {tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={`/demo?product=${encodeURIComponent(p.name)}`}
                        className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-xs font-semibold bg-white text-[#0A1628] hover:bg-cyan-100 shadow-sm transition-all"
                      >
                        <Calendar className="w-4 h-4" />
                        Request Walkthrough
                      </Link>
                      <Link
                        href={`/products/${p.slug}`}
                        className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-white hover:text-cyan-300 transition-colors"
                      >
                        Architecture Specs <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right side: Architecture Specs Card */}
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                    <div className="p-6 sm:p-8 rounded-2xl bg-[#040B18]/85 text-white border border-white/15 space-y-6">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                          Architecture Profile
                        </span>
                        <span className="text-[10px] font-mono text-emerald-300">INTERNAL BLUEPRINT</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {metrics.map((m, i) => (
                          <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                            <div className="text-2xl font-bold font-mono text-cyan-300">{m.value}</div>
                            <div className="text-[11px] text-slate-300 mt-1">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300 flex items-center justify-between">
                        <span>Architecture: Modular</span>
                        <span className="text-cyan-300 font-semibold">PostgreSQL / Prisma</span>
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
