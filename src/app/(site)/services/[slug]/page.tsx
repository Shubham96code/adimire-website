import React from 'react';
import { notFound, redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import ServiceDetailLayouts from '@/components/services/ServiceDetailLayouts';
import {
  getServiceBySlug,
  LEGACY_SERVICE_REDIRECTS,
} from '@/data/services-content';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.title} Engineering`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  // Redirect legacy slugs cleanly to canonical Enterprise 2.0 service URLs
  if (LEGACY_SERVICE_REDIRECTS[params.slug]) {
    redirect(`/services/${LEGACY_SERVICE_REDIRECTS[params.slug]}`);
  }

  const canonical = getServiceBySlug(params.slug);
  if (!canonical) {
    notFound();
  }

  // Merge any Admin CMS updates stored in DB if present
  const dbService = await prisma.service.findUnique({
    where: { slug: canonical.slug },
  });

  const mergedService = dbService
    ? {
        ...canonical,
        title: dbService.title || canonical.title,
        tagline: dbService.tagline || canonical.tagline,
        category: dbService.category || canonical.category,
        shortDesc: dbService.shortDesc || canonical.shortDesc,
        fullDesc: dbService.fullDesc || canonical.fullDesc,
      }
    : canonical;

  const relatedProjects = await prisma.project.findMany({
    where: {
      slug: { in: canonical.relatedProjectSlugs },
    },
    select: {
      id: true,
      slug: true,
      title: true,
      projectType: true,
      status: true,
      industry: true,
      description: true,
      techStack: true,
    },
    orderBy: { order: 'asc' },
  });

  return (
    <ServiceDetailLayouts
      service={mergedService}
      relatedProjects={relatedProjects}
    />
  );
}
