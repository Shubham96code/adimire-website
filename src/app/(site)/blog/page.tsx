import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { parseJsonSafe } from '@/lib/utils';
import {
  BookOpen,
  Clock,
  ArrowRight,
  User,
} from 'lucide-react';

export const metadata = {
  title: 'Insights & Technology Perspectives — Adimire Ent',
  description:
    'Deep dives on modern software architecture, enterprise AI agents, system design, and industry digitization.',
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <BookOpen className="w-3.5 h-3.5 text-accent-orange" />
            <span>Adimire Research & Engineering Perspectives</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Perspectives on Software,{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Design & AI Systems.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            Architectural whitepapers, UX teardowns, and engineering essays written by practitioners actively building high-scale digital platforms.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {posts.map((post) => {
            const tags = parseJsonSafe<string[]>(post.tags, []);

            return (
              <article
                key={post.id}
                className="editorial-card p-8 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-4">
                    <span className="px-3 py-1 rounded-full bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-text-muted">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-accent-orange transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-background border border-black/[0.06] text-text-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-black/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <User className="w-3.5 h-3.5 text-accent-orange" />
                    <span>{post.author}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark group-hover:text-accent-orange transition-colors"
                  >
                    Read Full Article
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
