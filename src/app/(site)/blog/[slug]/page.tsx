import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { parseJsonSafe, formatDate } from '@/lib/utils';
import {
  ArrowLeft,
  Clock,
  User,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post) return { title: 'Article Not Found | Adimire Ent' };

  return {
    title: `${post.title} | Adimire Insights`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post) {
    notFound();
  }

  const tags = parseJsonSafe<string[]>(post.tags, []);

  const otherPosts = await prisma.blogPost.findMany({
    where: { slug: { not: post.slug } },
    take: 3,
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
              {post.category}
            </span>
            <span className="text-xs font-mono text-text-secondary flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed mb-6">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between py-4 border-y border-slate-200 text-xs font-mono text-text-secondary">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-accent-orange" />
              <span className="text-text-primary font-medium">{post.author}</span>
            </div>
            <div>
              Published: {formatDate(post.publishedAt)}
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="glass-panel-heavy rounded-3xl p-8 sm:p-12 border border-white shadow-glass-md mb-16">
          <div className="space-y-6 text-text-primary text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {post.content}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-xl bg-white text-xs font-mono text-accent-orange border border-slate-200 shadow-sm"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <div className="pt-12 border-t border-slate-200">
          <h3 className="text-xl font-bold text-text-primary mb-6">Continue Reading</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherPosts.map((op) => (
              <Link
                key={op.id}
                href={`/blog/${op.slug}`}
                className="glass-panel rounded-3xl p-6 border border-white hover:border-orange-200 transition-all flex flex-col justify-between glass-hover shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-mono text-accent-orange uppercase mb-2 block font-semibold">
                    {op.category}
                  </span>
                  <h4 className="font-bold text-text-primary text-sm mb-2 line-clamp-2">{op.title}</h4>
                  <p className="text-xs text-text-secondary line-clamp-2">{op.excerpt}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-accent-orange">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
