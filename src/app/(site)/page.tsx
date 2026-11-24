import React from 'react';
import prisma from '@/lib/prisma';
import HomeExperience from '@/components/home/HomeExperience';

export const revalidate = 60;

export default async function HomePage() {
  const [projects, articles, products] = await Promise.all([
    prisma.project.findMany({
      orderBy: { order: 'asc' },
      take: 3,
      select: {
        id: true,
        slug: true,
        title: true,
        projectType: true,
        status: true,
        industry: true,
        category: true,
        description: true,
        techStack: true,
        screenshots: true,
      },
    }),
    prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
      take: 2,
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        category: true,
        readTime: true,
      },
    }),
    prisma.product.findMany({
      orderBy: { priority: 'asc' },
      take: 4,
      select: {
        id: true,
        slug: true,
        name: true,
        tagline: true,
        category: true,
        status: true,
      },
    }),
  ]);

  return (
    <HomeExperience
      projects={projects}
      articles={articles}
      products={products}
    />
  );
}
