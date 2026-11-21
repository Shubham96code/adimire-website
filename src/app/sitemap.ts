import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.adimire.com';

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/products',
    '/industries',
    '/portfolio',
    '/careers',
    '/blog',
    '/contact',
    '/demo',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  try {
    // Dynamic routes from database
    const [services, products, industries, projects, blogs, careers] = await Promise.all([
      prisma.service.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.product.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.industry.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.project.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.blogPost.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      prisma.careerOpening.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    ]);

    const serviceUrls: MetadataRoute.Sitemap = services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: s.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    const productUrls: MetadataRoute.Sitemap = products.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.9,
    }));

    const industryUrls: MetadataRoute.Sitemap = industries.map((i) => ({
      url: `${baseUrl}/industries/${i.slug}`,
      lastModified: i.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    const projectUrls: MetadataRoute.Sitemap = projects.map((pr) => ({
      url: `${baseUrl}/portfolio/${pr.slug}`,
      lastModified: pr.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

    const blogUrls: MetadataRoute.Sitemap = blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));

    const careerUrls: MetadataRoute.Sitemap = careers.map((c) => ({
      url: `${baseUrl}/careers/${c.slug}`,
      lastModified: c.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.6,
    }));

    return [
      ...staticRoutes,
      ...productUrls,
      ...serviceUrls,
      ...industryUrls,
      ...projectUrls,
      ...blogUrls,
      ...careerUrls,
    ];
  } catch (error) {
    return staticRoutes;
  }
}
