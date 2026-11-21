import React from 'react';
import prisma from '@/lib/prisma';
import { BookOpen, Clock, User, CheckCircle2 } from 'lucide-react';
import { parseJsonSafe, formatDate } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminBlogsPage() {
  const articles = await prisma.blogPost.findMany({
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-dark">Insights & Whitepapers CMS</h1>
          <p className="text-xs text-text-muted mt-1 font-mono">
            Architectural teardowns, research papers, and technical thought leadership.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
          {articles.length} Articles Published
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art) => {
          const tags = parseJsonSafe<string[]>(art.tags, []);

          return (
            <div
              key={art.id}
              className="editorial-card p-6 sm:p-7 bg-white border border-black/[0.06] shadow-subtle-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                    {art.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-text-muted font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-brand-dark">{art.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed line-clamp-3">
                  {art.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-background border border-black/[0.06] text-text-muted"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] mt-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-text-muted">
                  <User className="w-3.5 h-3.5 text-accent-orange" />
                  <span>{art.author}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Published
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
