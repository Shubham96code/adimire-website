import React from 'react';
import prisma from '@/lib/prisma';
import InsightsGrid, { type InsightArticleItem } from '@/components/insights/InsightsGrid';
import { formatDate } from '@/lib/utils';
import { BookOpen } from 'lucide-react';

export const metadata = {
  title: 'Engineering Insights & Architecture Blog',
  description:
    'Technical essays on Next.js App Router, Three.js optimization, server-enforced RBAC, PostgreSQL Row Level Security, and resilient software engineering.',
};

export const revalidate = 60;

export default async function InsightsPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

  const formattedPosts: InsightArticleItem[] = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    readTime: post.readTime,
    author: post.author,
    tags: post.tags,
    publishedAtLabel: formatDate(post.publishedAt),
  }));

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-cyan-300" />
            <span>Adimire Engineering Insights</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Engineering Notes &amp; Technical{' '}
            <em className="font-serif italic font-normal text-cyan-300">Perspectives</em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Practical guides written by our engineering team covering modular software architecture, RBAC authorization, interactive WebGL 3D, and resilient mobile UX.
          </p>
        </div>

        <InsightsGrid posts={formattedPosts} />
      </div>
    </div>
  );
}
