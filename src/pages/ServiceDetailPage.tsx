import React, { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ServiceDetailLayouts from '@/components/services/ServiceDetailLayouts';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import {
  getServiceBySlug,
  LEGACY_SERVICE_REDIRECTS,
  type ServiceSpec,
} from '@/data/services-content';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();

  const legacyTarget = LEGACY_SERVICE_REDIRECTS[slug];
  const canonical = legacyTarget ? undefined : getServiceBySlug(slug);

  const [dbService, setDbService] = useState<any | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<any[]>([]);
  const [lookupDone, setLookupDone] = useState<boolean>(Boolean(canonical));

  useEffect(() => {
    if (legacyTarget || !slug) return;
    let mounted = true;
    setLookupDone(Boolean(canonical));

    const targetSlug = canonical ? canonical.slug : slug;
    const reqs: [Promise<any>, Promise<any>] = [
      apiFetch(`/api/services/slug/${encodeURIComponent(targetSlug)}`).then((r) =>
        r.ok ? r.json() : null
      ),
      canonical
        ? apiFetch(
            `/api/portfolio?slugs=${encodeURIComponent(canonical.relatedProjectSlugs.join(','))}`
          ).then((r) => (r.ok ? r.json() : null))
        : Promise.resolve(null),
    ];

    Promise.all(reqs)
      .then(([srvJson, projJson]) => {
        if (!mounted) return;
        if (srvJson?.service) {
          setDbService(srvJson.service);
        }
        if (Array.isArray(projJson?.projects)) {
          setRelatedProjects(projJson.projects);
        }
      })
      .catch(() => {
        // Fallback cleanly
      })
      .finally(() => {
        if (mounted) setLookupDone(true);
      });

    return () => {
      mounted = false;
    };
  }, [slug, canonical, legacyTarget]);

  const mergedService: ServiceSpec | null = canonical
    ? dbService
      ? (() => {
          const f = parseJsonSafe<string[]>(dbService.features, []);
          const d = parseJsonSafe<string[]>(dbService.deliverables, []);
          return {
            ...canonical,
            title: dbService.title || canonical.title,
            tagline: dbService.tagline || canonical.tagline,
            category: dbService.category || canonical.category,
            shortDesc: dbService.shortDesc || canonical.shortDesc,
            fullDesc: dbService.fullDesc || canonical.fullDesc,
            icon: dbService.icon || canonical.icon,
            features: f.length > 0 ? f : canonical.features,
            deliverables: d.length > 0 ? d : canonical.deliverables,
            pricingGuide: dbService.pricingGuide || canonical.pricingGuide,
          };
        })()
      : canonical
    : dbService
      ? {
          slug: dbService.slug,
          title: dbService.title,
          tagline: dbService.tagline || dbService.shortDesc,
          category: dbService.category || 'Core Engineering',
          icon: dbService.icon || 'Cpu',
          layoutVariant: 'custom-blueprint',
          shortDesc: dbService.shortDesc,
          fullDesc: dbService.fullDesc,
          features: parseJsonSafe<string[]>(dbService.features, []),
          deliverables: parseJsonSafe<string[]>(dbService.deliverables, []),
          businessProblems: [],
          approachSteps: [],
          techStack: [],
          processSteps: [],
          useCases: [],
          faqs: [],
          relatedProjectSlugs: [],
          pricingGuide: dbService.pricingGuide || 'Scoped by milestone & architecture requirements',
          order: typeof dbService.order === 'number' ? dbService.order : 99,
          isFeatured: Boolean(dbService.isFeatured),
        }
      : null;

  usePageMeta(
    mergedService ? `${mergedService.title} Engineering` : 'Service Not Found',
    mergedService?.shortDesc
  );

  if (legacyTarget) {
    return <Navigate to={`/services/${legacyTarget}`} replace />;
  }

  if (!lookupDone) {
    return (
      <div className="py-24 text-center text-xs font-mono text-slate-300">
        Loading service specification...
      </div>
    );
  }

  if (!mergedService) {
    return <NotFoundPage embedded />;
  }

  return (
    <ServiceDetailLayouts
      service={mergedService}
      relatedProjects={relatedProjects}
    />
  );
}
