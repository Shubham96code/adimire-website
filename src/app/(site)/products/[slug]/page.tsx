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
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Software Products</span>
          </Link>
        </div>

        {/* Product Hero */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Internal Prototype • {product.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0A1628] leading-tight mb-4">
            {product.name}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-blue-600 max-w-3xl mb-6">
            {product.tagline}
          </p>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl">
            {product.overview}
          </p>
        </div>

        {/* Target Architecture Metrics Row */}
        {metrics.length > 0 && (
          <div className="rounded-3xl bg-white p-8 border border-slate-200 mb-16 shadow-sm">
            <div className="text-xs font-mono uppercase text-blue-600 font-semibold tracking-wider mb-6">
              Design & Architecture Targets (Internal Reference):
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl sm:text-4xl font-mono font-extrabold text-[#0A1628] mb-1">
                    {m.value}
                  </div>
                  <div className="text-xs text-slate-600">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deep Features Grid */}
        <div className="mb-20">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0A1628] mb-2">
              Capabilities & Architectural Modules
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Modular building blocks engineered for maintainable custom deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white p-6 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1628] mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Box */}
        <div className="rounded-3xl bg-white p-8 sm:p-12 border border-slate-200 shadow-sm mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-600 uppercase mb-2 font-semibold">
                <Server className="w-4 h-4" /> Underlying Technology Stack
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1628] mb-4">
                Modular Architecture Boundaries
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Designed with clean TypeScript APIs, PostgreSQL row-level isolation patterns, and container-ready configuration so teams can extend or host on managed cloud infrastructure.
              </p>
              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-xl bg-slate-50 text-xs font-mono font-medium text-[#0A1628] border border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">Data Isolation:</span>
                  <span className="text-[#0A1628] font-medium">Role-Based / PostgreSQL RLS</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">API Standards:</span>
                  <span className="text-[#0A1628] font-medium">RESTful JSON / Zod Validated</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">Access Model:</span>
                  <span className="text-blue-600 font-bold">Server-Enforced RBAC</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-600">Stage:</span>
                  <span className="text-[#0A1628] font-medium">Internal Prototype / Customizable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Scheduler Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mb-2">
              Book a Dedicated Walkthrough of {product.name}
            </h3>
            <p className="text-sm text-slate-600">
              Review the admin workflows, role-based portals, and architecture specs with our engineers.
            </p>
          </div>
          <DemoRequestForm initialProduct={product.name} />
        </div>

        {/* Other Products */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-[#0A1628]">Other Platform Prototypes</h4>
            <Link href="/products" className="text-xs font-mono text-blue-600 hover:underline">
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProducts.map((op) => (
              <Link
                key={op.id}
                href={`/products/${op.slug}`}
                className="rounded-3xl bg-white p-6 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-mono text-blue-600 uppercase mb-2 block font-semibold">
                    {op.category}
                  </span>
                  <h5 className="font-bold text-[#0A1628] text-base mb-1">{op.name}</h5>
                  <p className="text-xs text-slate-600 line-clamp-2">{op.tagline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-blue-600">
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
