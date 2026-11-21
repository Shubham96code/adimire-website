import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import {
  ArrowLeft,
  CheckCircle2,
  PackageCheck,
  Layers,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) return { title: 'Service Not Found | Adimire Ent' };

  return {
    title: `${service.title} | Adimire Ent`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) {
    notFound();
  }

  const features = parseJsonSafe<string[]>(service.features, []);
  const deliverables = parseJsonSafe<string[]>(service.deliverables, []);

  const otherServices = await prisma.service.findMany({
    where: { slug: { not: service.slug } },
    take: 3,
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Services</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16 md:mb-20">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-accent-orange" />
              <span>{service.category}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary leading-tight mb-6">
              {service.title}
            </h1>

            <p className="text-base sm:text-xl text-text-secondary leading-relaxed mb-6">
              {service.shortDesc}
            </p>

            <div className="text-text-secondary text-sm sm:text-base leading-relaxed mb-8">
              <p>{service.fullDesc}</p>
            </div>

            {service.pricingGuide && (
              <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between max-w-md shadow-sm">
                <span className="text-xs font-mono text-text-secondary">Estimated Investment:</span>
                <span className="text-sm font-mono font-bold text-accent-orange">{service.pricingGuide}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="glass-panel-heavy rounded-3xl p-6 sm:p-8 border border-white shadow-glass-md">
              <div className="w-14 h-14 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center mb-6 shadow-sm">
                <DynamicIcon name={service.icon} className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-text-primary mb-2">Service Overview</h4>
              <div className="space-y-3 text-xs font-mono text-text-secondary">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span>Division:</span>
                  <span className="text-text-primary font-medium">IT Services</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span>Delivery Model:</span>
                  <span className="text-text-primary font-medium">Agile Milestones</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span>Codebase IP:</span>
                  <span className="text-emerald-600 font-bold">100% Client Owned</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>Support Included:</span>
                  <span className="text-text-primary font-medium">60-Day SLA Handover</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features & Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Key Capabilities</h3>
            </div>
            <div className="space-y-3.5">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  <span className="text-text-primary">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-orange-50 text-accent-orange shadow-sm">
                <PackageCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Client Deliverables</h3>
            </div>
            <div className="space-y-3.5">
              {deliverables.map((d, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-text-primary">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-2">
              Request a Technical Proposal for {service.title}
            </h3>
            <p className="text-sm text-text-secondary">
              Submit your project scope below. Our solutions architect will respond with a preliminary timeline, stack recommendation, and cost estimate.
            </p>
          </div>
          <LeadForm initialService={service.title} />
        </div>

        {/* Related Services */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-text-primary">Related Services</h4>
            <Link href="/services" className="text-xs font-mono text-accent-orange hover:underline">
              All 10 Services →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherServices.map((os) => (
              <Link
                key={os.id}
                href={`/services/${os.slug}`}
                className="glass-panel rounded-3xl p-6 border border-white hover:border-orange-200 transition-all flex flex-col justify-between glass-hover"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                    <DynamicIcon name={os.icon} className="w-5 h-5" />
                  </div>
                  <h5 className="font-bold text-text-primary text-base mb-1">{os.title}</h5>
                  <p className="text-xs text-text-secondary line-clamp-2">{os.shortDesc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-accent-orange">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
