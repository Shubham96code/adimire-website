import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { parseJsonSafe, formatDate } from '@/lib/utils';
import { BookOpen, Clock, ArrowRight, User } from 'lucide-react';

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

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Adimire Engineering Insights</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
            Engineering Notes &amp; Technical Perspectives
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Practical guides written by our engineering team covering modular software architecture, RBAC authorization, WebGL performance, and field-resilient mobile UX.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => {
            const tags = parseJsonSafe<string[]>(post.tags, []);

            return (
              <article
                key={post.id}
                className="editorial-card p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] font-semibold border border-blue-200">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors mb-3">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-600"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <User className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <Link
                    href={`/insights/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1628] group-hover:text-[#2563EB]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
