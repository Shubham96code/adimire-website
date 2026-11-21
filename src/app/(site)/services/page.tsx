import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import { ArrowRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';

export const metadata = {
  title: 'Engineering Services & Digital Transformation — Adimire Ent',
  description:
    'Explore our core engineering services: Next.js website development, mobile apps, enterprise AI, cloud architecture, and modern product design.',
};

export const revalidate = 60;

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-accent-orange" />
            <span>IT Services & Digital Growth Division</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Digital Capabilities Built for{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Speed & Reliability.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            From modern e-commerce storefronts to mission-critical healthcare backends and custom AI agents. Inspect our core engineering capabilities below.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((srv) => {
            const features = parseJsonSafe<string[]>(srv.features, []);

            return (
              <div
                key={srv.id}
                className="editorial-card p-8 sm:p-10 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                      <DynamicIcon name={srv.icon} className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-background border border-black/[0.06] text-text-muted">
                      {srv.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-accent-orange transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {srv.shortDesc}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    <div className="text-xs font-mono uppercase text-accent-orange font-semibold tracking-wider">
                      Core Features:
                    </div>
                    {features.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-text-primary">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {srv.pricingGuide && (
                    <div className="text-xs font-mono text-text-muted mb-6">
                      Pricing: <span className="text-brand-dark font-semibold">{srv.pricingGuide}</span>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors"
                  >
                    View Engineering Specs
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(srv.title)}`}
                    className="text-xs font-semibold text-accent-orange hover:text-accent-orange-hover"
                  >
                    Inquire Now →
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
