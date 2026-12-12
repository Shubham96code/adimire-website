import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import ServicesFilterGrid from '@/components/services/ServicesFilterGrid';
import { SERVICES_CATALOG, type ServiceSpec } from '@/data/services-content';
import { ArrowRight, Code2 } from 'lucide-react';

function mergeDbServices(dbServices: any[]): ServiceSpec[] {
  const bySlug = new Map<string, any>();
  dbServices.forEach((s) => {
    if (s?.slug) bySlug.set(s.slug, s);
  });

  const merged = SERVICES_CATALOG.map((canonical) => {
    const db = bySlug.get(canonical.slug);
    if (!db) return canonical;
    bySlug.delete(canonical.slug);
    const dbFeatures = parseJsonSafe<string[]>(db.features, []);
    const dbDeliverables = parseJsonSafe<string[]>(db.deliverables, []);
    return {
      ...canonical,
      title: db.title || canonical.title,
      tagline: db.tagline || canonical.tagline,
      category: db.category || canonical.category,
      shortDesc: db.shortDesc || canonical.shortDesc,
      fullDesc: db.fullDesc || canonical.fullDesc,
      icon: db.icon || canonical.icon,
      features: dbFeatures.length > 0 ? dbFeatures : canonical.features,
      deliverables: dbDeliverables.length > 0 ? dbDeliverables : canonical.deliverables,
      pricingGuide: db.pricingGuide || canonical.pricingGuide,
    };
  });

  for (const extra of bySlug.values()) {
    const extraFeatures = parseJsonSafe<string[]>(extra.features, []);
    const extraDeliverables = parseJsonSafe<string[]>(extra.deliverables, []);
    merged.push({
      slug: extra.slug,
      title: extra.title,
      tagline: extra.tagline || extra.shortDesc,
      category: extra.category || 'Core Engineering',
      icon: extra.icon || 'Cpu',
      layoutVariant: 'custom-blueprint',
      shortDesc: extra.shortDesc,
      fullDesc: extra.fullDesc,
      features: extraFeatures,
      deliverables: extraDeliverables,
      businessProblems: [],
      approachSteps: [],
      techStack: [],
      processSteps: [],
      useCases: [],
      faqs: [],
      relatedProjectSlugs: [],
      pricingGuide: extra.pricingGuide || 'Scoped by milestone & architecture requirements',
      order: typeof extra.order === 'number' ? extra.order : 99,
      isFeatured: Boolean(extra.isFeatured),
    });
  }

  return merged;
}

export default function ServicesPage() {
  usePageMeta(
    'Engineering Services & Digital Practices',
    'Explore Adimire Ent engineering services: Web Development, Mobile App Development, AI & Machine Learning, Cloud Computing, DevOps, SaaS Development, UI/UX Design, and Custom Software.'
  );

  const [services, setServices] = useState<ServiceSpec[]>(SERVICES_CATALOG);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/services')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.services) && json.services.length > 0) {
          setServices(mergeDbServices(json.services));
        }
      })
      .catch(() => {
        // Keep canonical SERVICES_CATALOG cleanly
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
            <Code2 className="w-3.5 h-3.5 text-cyan-300" />
            <span>{services.length} Specialized Engineering Practices</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Full-Lifecycle Software{' '}
            <em className="font-serif italic font-normal text-cyan-300">Engineering</em>{' '}
            &amp; Architecture
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Every capability below has a dedicated technical specification covering business challenges, our engineering approach, technology stack, delivery stages, and answers to common questions.
          </p>
        </div>

        <ServicesFilterGrid services={services} />

        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-light text-white">Need help scoping a multi-disciplinary build?</h2>
            <p className="text-sm text-slate-300">
              Share your requirements with our team in Narhe, Pune for a clear technical recommendation.
            </p>
          </div>
          <Link
            href="/contact"
            className="min-h-[44px] px-6 py-3.5 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <span>Request Technical Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
