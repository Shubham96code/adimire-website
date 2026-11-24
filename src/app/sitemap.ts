import type { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';
import { SERVICES_CATALOG } from '@/data/services-content';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL || 'https://adimire-website.vercel.app'
  ).replace(/\/+$/, '');

  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/solutions', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/industries', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/portfolio', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/technology', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/careers', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/careers/apply', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/insights', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/products', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/demo', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/brand-film', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.4, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.4, changeFrequency: 'monthly' },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const serviceSlugs = new Set<string>(SERVICES_CATALOG.map((s) => s.slug));
  const dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const [services, posts, projects, industries, careers, products] = await Promise.all([
      prisma.service.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.blogPost.findMany({
        where: { isPublished: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.project.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.industry.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.careerOpening.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.product.findMany({ select: { slug: true, updatedAt: true } }),
    ]);

    services.forEach((s) => {
      serviceSlugs.delete(s.slug);
      dynamicEntries.push({
        url: `${baseUrl}/services/${s.slug}`,
        lastModified: s.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.85,
      });
    });

    posts.forEach((b) => {
      dynamicEntries.push({
        url: `${baseUrl}/insights/${b.slug}`,
        lastModified: b.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.75,
      });
    });

    projects.forEach((p) => {
      dynamicEntries.push({
        url: `${baseUrl}/portfolio/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.75,
      });
    });

    industries.forEach((ind) => {
      dynamicEntries.push({
        url: `${baseUrl}/industries/${ind.slug}`,
        lastModified: ind.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.75,
      });
    });

    careers.forEach((c) => {
      dynamicEntries.push({
        url: `${baseUrl}/careers/${c.slug}`,
        lastModified: c.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    });

    products.forEach((pr) => {
      dynamicEntries.push({
        url: `${baseUrl}/products/${pr.slug}`,
        lastModified: pr.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    });
  } catch {
    // Fallback cleanly using static entries + canonical service slugs
  }

  serviceSlugs.forEach((slug) => {
    dynamicEntries.push({
      url: `${baseUrl}/services/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  });

  return [...staticEntries, ...dynamicEntries];
}
