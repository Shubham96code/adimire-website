import React from 'react';
import prisma from '@/lib/prisma';
import { Building2, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminIndustriesPage() {
  const industries = await prisma.industry.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-dark">Industry Solutions CMS</h1>
          <p className="text-xs text-text-muted mt-1 font-mono">
            Manage industry-specific operating architectures and compliance blueprints.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
          {industries.length} Verticals Active
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((ind) => (
          <div
            key={ind.id}
            className="editorial-card p-6 bg-white border border-black/[0.06] shadow-subtle-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-text-muted">Order #{ind.order + 1}</span>
              </div>

              <h3 className="text-lg font-bold text-brand-dark mb-1">{ind.name}</h3>
              <p className="text-xs font-mono text-accent-orange font-medium mb-3">{ind.headline}</p>
              <p className="text-xs text-text-muted leading-relaxed line-clamp-3 mb-4">
                {ind.description}
              </p>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs">
              <span className="font-mono text-text-muted">Slug: /{ind.slug}</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
