import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '@/lib/navigation';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import DemoRequestForm from '@/components/forms/DemoRequestForm';
import {
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  Server,
} from 'lucide-react';

export default function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [state, setState] = useState<{
    loading: boolean;
    notFound: boolean;
    product: any | null;
    otherProducts: any[];
  }>({
    loading: true,
    notFound: false,
    product: null,
    otherProducts: [],
  });

  useEffect(() => {
    let mounted = true;
    setState((s) => ({ ...s, loading: true, notFound: false }));
    apiFetch(`/api/products/slug/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!mounted) return;
        if (res.status === 404) {
          setState({ loading: false, notFound: true, product: null, otherProducts: [] });
          return;
        }
        const json = await res.json();
        if (mounted && json?.product) {
          setState({
            loading: false,
            notFound: false,
            product: json.product,
            otherProducts: Array.isArray(json.otherProducts) ? json.otherProducts : [],
          });
        } else if (mounted) {
          setState({ loading: false, notFound: true, product: null, otherProducts: [] });
        }
      })
      .catch(() => {
        if (mounted) {
          setState({ loading: false, notFound: true, product: null, otherProducts: [] });
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const { product, otherProducts, loading, notFound } = state;

  usePageMeta(
    product ? `${product.name} — ${product.tagline} | Adimire Ent` : 'Product Details | Adimire Ent',
    product?.overview
  );

  if (loading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-slate-300">
        Loading platform blueprint...
      </div>
    );
  }

  if (notFound || !product) {
    return <NotFoundPage embedded />;
  }

  const features = parseJsonSafe<{ title: string; desc: string }[]>(product.features, []);
  const metrics = parseJsonSafe<{ label: string; value: string }[]>(product.metrics, []);
  const tech = parseJsonSafe<string[]>(product.techStack, []);

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Software Products</span>
          </Link>
        </div>

        {/* Product Hero */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Internal Prototype • {product.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-light text-white leading-tight mb-4">
            {product.name}
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-cyan-200 max-w-3xl mb-6">
            {product.tagline}
          </p>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl">
            {product.overview}
          </p>
        </div>

        {/* Target Architecture Metrics Row */}
        {metrics.length > 0 && (
          <div className="peach-glass-card rounded-3xl p-8 mb-16">
            <div className="text-xs font-mono uppercase text-cyan-300 font-semibold tracking-wider mb-6">
              Design &amp; Architecture Targets (Internal Reference):
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl sm:text-4xl font-mono font-bold text-cyan-300 mb-1">
                    {m.value}
                  </div>
                  <div className="text-xs text-slate-300">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deep Features Grid */}
        <div className="mb-20">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-4xl font-light text-white mb-2">
              Capabilities &amp; Architectural Modules
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Modular building blocks engineered for maintainable custom deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="peach-glass-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Box */}
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase mb-2 font-semibold">
                <Server className="w-4 h-4" /> Underlying Technology Stack
              </div>
              <h2 className="text-2xl sm:text-3xl font-light text-white mb-4">
                Modular Architecture Boundaries
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Designed with clean TypeScript APIs, PostgreSQL row-level isolation patterns, and container-ready configuration so teams can extend or host on managed cloud infrastructure.
              </p>
              <div className="flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-xl bg-white/10 text-xs font-mono font-medium text-slate-100 border border-white/15"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 rounded-2xl bg-[#040B18]/85 border border-white/15 space-y-3 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">Data Isolation:</span>
                  <span className="text-white font-medium">Role-Based / PostgreSQL RLS</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">API Standards:</span>
                  <span className="text-white font-medium">RESTful JSON / Zod Validated</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-slate-300">Access Model:</span>
                  <span className="text-cyan-300 font-bold">Server-Enforced RBAC</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-300">Stage:</span>
                  <span className="text-white font-medium">Internal Prototype / Customizable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Scheduler Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-light text-white mb-2">
              Book a Dedicated Walkthrough of{' '}
              <em className="font-serif italic font-normal text-cyan-300">{product.name}</em>
            </h2>
            <p className="text-sm text-slate-300">
              Review the admin workflows, role-based portals, and architecture specs with our engineers.
            </p>
          </div>
          <DemoRequestForm initialProduct={product.name} />
        </div>

        {/* Other Products */}
        <div className="pt-12 border-t border-white/15">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold text-white">Other Platform Prototypes</h3>
            <Link
              href="/products"
              className="text-xs font-mono text-cyan-300 hover:underline min-h-[44px] inline-flex items-center"
            >
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProducts.map((op) => (
              <Link
                key={op.id}
                href={`/products/${op.slug}`}
                className="peach-glass-card rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono text-cyan-300 uppercase mb-2 block font-semibold">
                    {op.category}
                  </span>
                  <h4 className="font-semibold text-white group-hover:text-cyan-300 text-base mb-1 transition-colors">
                    {op.name}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2">{op.tagline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1 text-xs font-semibold text-cyan-300 min-h-[44px]">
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
