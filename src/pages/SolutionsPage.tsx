import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Calendar,
} from 'lucide-react';

export default function SolutionsPage() {
  usePageMeta(
    'Solutions & Internal Software Prototypes',
    'Explore Adimire Ent internal product prototypes and domain accelerators including PropSpace, KisanSetu, MedPulse, CommerceCraft, DineFlow, CoreSync, and ResidentOS.'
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
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Layers className="w-3.5 h-3.5 text-cyan-300" />
            <span>Software Solutions &amp; Accelerators</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Domain-Ready Architecture{' '}
            <em className="font-serif italic font-normal text-cyan-300">Prototypes</em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            In addition to custom software engineering, Adimire Ent develops reusable internal product prototypes and concept architectures across real estate, agriculture, healthcare, commerce, and community operations—adaptable cleanly into custom client deployments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((prod) => {
            const features = parseJsonSafe<{ title: string; desc: string }[]>(prod.features, []);
            const techStack = parseJsonSafe<string[]>(prod.techStack, []);
            const metrics = parseJsonSafe<{ label: string; value: string }[]>(prod.metrics, []);

            return (
              <div
                key={prod.id}
                className="peach-glass-card rounded-3xl h-full p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                      {prod.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/10 border border-white/15 text-slate-200">
                      Status: {prod.status}
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors mb-1.5">
                    {prod.name}
                  </h2>
                  <p className="text-xs font-semibold text-cyan-300 mb-3">{prod.tagline}</p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {prod.overview}
                  </p>

                  {metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 mb-6">
                      {metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-[10px] font-mono uppercase text-slate-400">
                            {m.label}
                          </div>
                          <div className="text-xs font-semibold text-white mt-0.5">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2 mb-6">
                    {features.slice(0, 3).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">{f.title}:</strong> {f.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {techStack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/products/${prod.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-white hover:text-cyan-300"
                  >
                    <span>Explore Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={prod.demoUrl || `/demo?product=${encodeURIComponent(prod.slug)}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs font-semibold transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Request Prototype Walkthrough</span>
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
