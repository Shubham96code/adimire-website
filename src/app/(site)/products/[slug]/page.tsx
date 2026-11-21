import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { parseJsonSafe } from '@/lib/utils';
import DemoRequestForm from '@/components/forms/DemoRequestForm';
import {
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  ArrowRight,
  Server,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) return { title: 'Product Not Found | Adimire Ent' };

  return {
    title: `${product.name} — ${product.tagline} | Adimire Ent`,
    description: product.overview,
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) {
    notFound();
  }

  const features = parseJsonSafe<{ title: string; desc: string }[]>(product.features, []);
  const metrics = parseJsonSafe<{ label: string; value: string }[]>(product.metrics, []);
  const tech = parseJsonSafe<string[]>(product.techStack, []);

  const otherProducts = await prisma.product.findMany({
    where: { slug: { not: product.slug } },
    take: 3,
    orderBy: { priority: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Software Products</span>
          </Link>
        </div>

        {/* Product Hero */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {product.status} Deployment Ready
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-text-primary leading-tight mb-4">
            {product.name}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-accent-orange max-w-3xl mb-6">
            {product.tagline}
          </p>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-4xl">
            {product.overview}
          </p>
        </div>

        {/* Metrics Row */}
        {metrics.length > 0 && (
          <div className="glass-panel-heavy rounded-3xl p-8 border border-white mb-16 shadow-glass-md">
            <div className="text-xs font-mono uppercase text-accent-orange font-semibold tracking-wider mb-6">
              Empirical Performance Benchmarks:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <div className="text-2xl sm:text-4xl font-mono font-extrabold text-text-primary mb-1">
                    {m.value}
                  </div>
                  <div className="text-xs text-text-secondary">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deep Features Grid */}
        <div className="mb-20">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-text-primary mb-2">
              Capabilities & Architectural Modules
            </h2>
            <p className="text-sm sm:text-base text-text-secondary">
              Everything required to operate at scale, out of the box with zero legacy dependencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="glass-panel rounded-3xl p-6 border border-white hover:border-orange-200 transition-all flex flex-col justify-between glass-hover shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">{f.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Box */}
        <div className="glass-panel-heavy rounded-3xl p-8 sm:p-12 border border-white shadow-glass-md mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent-orange uppercase mb-2 font-semibold">
                <Server className="w-4 h-4" /> Underlying Technology Stack
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
                Production-Hardened Engineering
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                Engineered with strict modular boundaries. Whether hosted on our isolated multi-region cloud or migrated into your private AWS/GCP VPC, every layer supports horizontal auto-scaling and zero-downtime upgrades.
              </p>
              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-xl bg-white text-xs font-mono font-medium text-text-primary border border-slate-200 shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-100 space-y-3 font-mono text-xs shadow-sm">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-text-secondary">Data Isolation:</span>
                  <span className="text-text-primary font-medium">Multi-Tenant / Dedicated DB</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-text-secondary">API Standards:</span>
                  <span className="text-text-primary font-medium">RESTful / Webhooks / GraphQL</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-text-secondary">Compliance:</span>
                  <span className="text-emerald-600 font-bold">SOC2, GDPR, RERA / ABDM</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-text-secondary">Backup Frequency:</span>
                  <span className="text-text-primary font-medium">Hourly Automated Snapshots</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Scheduler Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-2">
              Book a Dedicated Walkthrough of {product.name}
            </h3>
            <p className="text-sm text-text-secondary">
              See the live admin dashboard, role-based portals, and reporting engine configured with your industry workflows.
            </p>
          </div>
          <DemoRequestForm initialProduct={product.name} />
        </div>

        {/* Other Products */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-text-primary">Other Enterprise Platforms</h4>
            <Link href="/products" className="text-xs font-mono text-accent-orange hover:underline">
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProducts.map((op) => (
              <Link
                key={op.id}
                href={`/products/${op.slug}`}
                className="glass-panel rounded-3xl p-6 border border-white hover:border-orange-200 transition-all flex flex-col justify-between glass-hover shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-mono text-accent-orange uppercase mb-2 block font-semibold">
                    {op.category}
                  </span>
                  <h5 className="font-bold text-text-primary text-base mb-1">{op.name}</h5>
                  <p className="text-xs text-text-secondary line-clamp-2">{op.tagline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-accent-orange">
                  <span>Inspect Platform</span>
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
