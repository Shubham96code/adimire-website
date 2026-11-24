'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SceneStage3D from '@/components/three/SceneStage3D';
import TiltCard3D from '@/components/ui/TiltCard3D';
import { mapArticleToScene } from '@/components/three/scene-mapper';
import { parseJsonSafe } from '@/lib/utils';
import { BookOpen, Clock, ArrowRight, User, Sparkles } from 'lucide-react';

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

export default function Insights3DGrid({ posts }: { posts: InsightArticleItem[] }) {
  const [selectedSlug, setSelectedSlug] = useState(posts[0]?.slug || '');
  const activePost = posts.find((p) => p.slug === selectedSlug) || posts[0];
  const activeScene = activePost
    ? mapArticleToScene(activePost.slug, activePost.category)
    : 'insights-hub';

  return (
    <div className="space-y-12">
      {/* Interactive 3D Topic Preview Banner */}
      <div className="rounded-3xl bg-[#0A1628] text-white p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Article 3D Companion</span>
            </div>
            <h2 className="text-2xl font-extrabold leading-snug">
              {activePost ? activePost.title : 'Engineering Architecture Insights'}
            </h2>
            {activePost && (
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                {activePost.excerpt}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {posts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedSlug(p.slug)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                    selectedSlug === p.slug
                      ? 'bg-[#2563EB] text-white border-sky-400'
                      : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
                  }`}
                >
                  {p.category}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <SceneStage3D
              scene={activeScene}
              label={`3D Topic // ${activePost?.category || 'Insights'}`}
              sublabel="Drag to rotate"
              variant="dark"
              heightClass="h-[270px] sm:h-[320px]"
            />
          </div>
        </div>
      </div>

      {/* Tilt-Interactive Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => {
          const tags = parseJsonSafe<string[]>(post.tags, []);
          return (
            <TiltCard3D key={post.id} className="rounded-3xl">
              <article
                onMouseEnter={() => setSelectedSlug(post.slug)}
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
            </TiltCard3D>
          );
        })}
      </div>
    </div>
  );
}
