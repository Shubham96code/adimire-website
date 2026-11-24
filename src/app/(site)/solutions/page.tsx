import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SceneStage3D from '@/components/three/SceneStage3D';
import TiltCard3D from '@/components/ui/TiltCard3D';
import { parseJsonSafe } from '@/lib/utils';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Calendar,
} from 'lucide-react';

export const metadata = {
  title: 'Solutions & Internal Software Prototypes',
  description:
    'Explore Adimire Ent internal product prototypes and domain accelerators including PropSpace, KisanSetu, MedPulse, CommerceCraft, DineFlow, CoreSync, and ResidentOS.',
};

export const revalidate = 60;

export default async function SolutionsPage() {
  const products = await prisma.product.findMany({
    orderBy: { priority: 'asc' },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
              <Layers className="w-3.5 h-3.5" />
              <span>Software Solutions &amp; Accelerators</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
              Domain-Ready Architecture Prototypes
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              In addition to custom software engineering, Adimire Ent develops reusable internal product prototypes and concept architectures across real estate, agriculture, healthcare, commerce, and community operations—adaptable cleanly into custom client deployments.
            </p>
          </div>

          <div className="lg:col-span-6">
            <SceneStage3D
              scene="solutions"
              label="Modular SaaS Solutions Hub"
              sublabel="Drag to rotate"
              variant="dark"
              heightClass="h-[310px] sm:h-[360px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((prod) => {
            const features = parseJsonSafe<{ title: string; desc: string }[]>(prod.features, []);
            const techStack = parseJsonSafe<string[]>(prod.techStack, []);
            const metrics = parseJsonSafe<{ label: string; value: string }[]>(prod.metrics, []);

            return (
              <TiltCard3D key={prod.id} className="rounded-3xl">
                <div
                  className="editorial-card h-full p-8 flex flex-col justify-between group"
                >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                      {prod.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 text-slate-600">
                      Status: {prod.status}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-1.5">
                    {prod.name}
                  </h2>
                  <p className="text-xs font-semibold text-[#2563EB] mb-3">{prod.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {prod.overview}
                  </p>

                  {metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-6">
                      {metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-[10px] font-mono uppercase text-slate-500">
                            {m.label}
                          </div>
                          <div className="text-xs font-bold text-[#0A1628] mt-0.5">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2 mb-6">
                    {features.slice(0, 3).map((f) => (
                      <div key={f.title} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#0A1628]">{f.title}:</strong> {f.desc}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {techStack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/products/${prod.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1628] hover:text-[#2563EB]"
                  >
                    <span>Explore Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={prod.demoUrl || `/demo?product=${encodeURIComponent(prod.slug)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1628] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Request Prototype Walkthrough</span>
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
