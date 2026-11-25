import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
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
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Insights</span>
          </Link>
        </div>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
              {post.category}
            </span>
            <span className="text-xs font-mono text-slate-300 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-300" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-2 py-4 border-y border-white/15 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-cyan-300" />
              <span className="text-white font-medium">{post.author}</span>
            </div>
            <div>Published: {formatDate(post.publishedAt)}</div>
          </div>
        </header>

        <article className="peach-glass-card rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-slate-100 text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {post.content}
          </div>

          {tags.length > 0 && (
            <div className="pt-8 border-t border-white/15 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-xl bg-white/10 text-xs font-mono text-cyan-200 border border-white/15"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </article>

        {otherPosts.length > 0 && (
          <div className="pt-8 border-t border-white/15 space-y-6">
            <h2 className="text-xl font-semibold text-white">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherPosts.map((op) => (
                <Link
                  key={op.id}
                  href={`/insights/${op.slug}`}
                  className="peach-glass-card rounded-3xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-mono text-cyan-300 uppercase font-semibold block mb-1.5">
                      {op.category}
                    </span>
                    <h3 className="font-semibold text-white group-hover:text-cyan-300 text-sm mb-2 line-clamp-2">
                      {op.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2">{op.excerpt}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1 text-xs font-semibold text-cyan-300 min-h-[44px]">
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
