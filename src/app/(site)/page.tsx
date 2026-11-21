import React from 'react';
import prisma from '@/lib/prisma';
import UnifiedInteractiveExperience from '@/components/home/UnifiedInteractiveExperience';

export const revalidate = 60;

export default async function HomePage() {
  const [portfolioProjects, articles, careerOpenings] = await Promise.all([
    prisma.project.findMany({
      orderBy: { order: 'asc' },
    }),
    prisma.blogPost.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
    }),
    prisma.careerOpening.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return (
    <div className="min-h-screen text-text-primary selection:bg-accent-orange selection:text-white -mt-16 sm:-mt-20">
      <UnifiedInteractiveExperience
        portfolioProjects={portfolioProjects}
        articles={articles}
        careerOpenings={careerOpenings}
      />
    </div>
  );
}
