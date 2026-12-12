import React, { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ServiceDetailLayouts from '@/components/services/ServiceDetailLayouts';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import {
  getServiceBySlug,
  LEGACY_SERVICE_REDIRECTS,
} from '@/data/services-content';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();

  const legacyTarget = LEGACY_SERVICE_REDIRECTS[slug];
  const canonical = legacyTarget ? undefined : getServiceBySlug(slug);

  usePageMeta(
    canonical ? `${canonical.title} Engineering` : 'Service Not Found',
    canonical?.shortDesc
  );

  const [dbOverride, setDbOverride] = useState<Partial<typeof canonical> | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<any[]>([]);

  useEffect(() => {
    if (!canonical) return;
    let mounted = true;

    Promise.all([
      apiFetch(`/api/services/slug/${encodeURIComponent(canonical.slug)}`).then((r) =>
        r.ok ? r.json() : null
      ),
      apiFetch(
        `/api/portfolio?slugs=${encodeURIComponent(canonical.relatedProjectSlugs.join(','))}`
      ).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([srvJson, projJson]) => {
        if (!mounted) return;
        if (srvJson?.service) {
          setDbOverride(srvJson.service);
        }
        if (Array.isArray(projJson?.projects)) {
          setRelatedProjects(projJson.projects);
        }
      })
      .catch(() => {
        // Fallback cleanly to canonical static specification
      });

    return () => {
      mounted = false;
    };
  }, [canonical]);

  if (legacyTarget) {
    return <Navigate to={`/services/${legacyTarget}`} replace />;
  }

  if (!canonical) {
    return <NotFoundPage embedded />;
  }

  const mergedService = dbOverride
    ? {
        ...canonical,
        title: dbOverride.title || canonical.title,
        tagline: dbOverride.tagline || canonical.tagline,
        category: dbOverride.category || canonical.category,
        shortDesc: dbOverride.shortDesc || canonical.shortDesc,
        fullDesc: dbOverride.fullDesc || canonical.fullDesc,
      }
    : canonical;

  return (
    <ServiceDetailLayouts
      service={mergedService}
      relatedProjects={relatedProjects}
    />
  );
}
