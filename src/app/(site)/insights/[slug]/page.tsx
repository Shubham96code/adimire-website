import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SceneStage3D from '@/components/three/SceneStage3D';
import { mapArticleToScene } from '@/components/three/scene-mapper';
import { parseJsonSafe, formatDate } from '@/lib/utils';
import { ArrowLeft, Clock, User, ArrowRight } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} — Insights`,
    description: post.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post || !post.isPublished) {
    notFound();
  }

  const tags = parseJsonSafe<string[]>(post.tags, []);
  const otherPosts = await prisma.blogPost.findMany({
    where: { isPublished: true, slug: { not: post.slug } },
    take: 3,
    orderBy: { publishedAt: 'desc' },
  });

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Organization', name: post.author },
    datePublished: post.publishedAt.toISOString(),
  };

  return (
    <div className="py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Insights</span>
          </Link>
        </div>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
              {post.category}
            </span>
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A1628] leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-2 py-4 border-y border-slate-200 text-xs font-mono text-slate-500">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#2563EB]" />
              <span className="text-[#0A1628] font-medium">{post.author}</span>
            </div>
            <div>Published: {formatDate(post.publishedAt)}</div>
          </div>
        </header>

        <SceneStage3D
          scene={mapArticleToScene(post.slug, post.category)}
          label={`3D Visualization // ${post.category}`}
          sublabel="Drag to rotate"
          variant="dark"
          heightClass="h-[250px] sm:h-[290px]"
        />

        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-[#0A1628] text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {post.content}
          </div>

          {tags.length > 0 && (
            <div className="pt-8 border-t border-slate-100 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-xl bg-slate-50 text-xs font-mono text-[#2563EB] border border-slate-200"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </article>

        {otherPosts.length > 0 && (
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <h2 className="text-xl font-bold text-[#0A1628]">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherPosts.map((op) => (
                <Link
                  key={op.id}
                  href={`/insights/${op.slug}`}
                  className="editorial-card p-6 flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-mono text-[#2563EB] uppercase font-semibold block mb-1.5">
                      {op.category}
                    </span>
                    <h3 className="font-bold text-[#0A1628] group-hover:text-[#2563EB] text-sm mb-2 line-clamp-2">
                      {op.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{op.excerpt}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
