import React from 'react';
import Link from 'next/link';
import { parseJsonSafe } from '@/lib/utils';
import { BookOpen, Clock, ArrowRight, User } from 'lucide-react';

export interface InsightArticleItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  tags: string;
  publishedAtLabel: string;
}

export default function InsightsGrid({ posts }: { posts: InsightArticleItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {posts.map((post) => {
        const tags = parseJsonSafe<string[]>(post.tags, []);
        return (
          <article
            key={post.id}
            className="editorial-card h-full p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] font-semibold border border-blue-200 inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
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
                <span>{post.publishedAtLabel}</span>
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
  );
}
