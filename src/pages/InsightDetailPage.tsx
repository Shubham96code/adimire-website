import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '@/lib/navigation';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe, formatDate } from '@/lib/utils';
import { ArrowLeft, Clock, User, ArrowRight } from 'lucide-react';

export default function InsightDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [state, setState] = useState<{
    loading: boolean;
    notFound: boolean;
    post: any | null;
    otherPosts: any[];
  }>({
    loading: true,
    notFound: false,
    post: null,
    otherPosts: [],
  });

  useEffect(() => {
    let mounted = true;
    setState((s) => ({ ...s, loading: true, notFound: false }));
    apiFetch(`/api/blogs/slug/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!mounted) return;
        if (res.status === 404) {
          setState({ loading: false, notFound: true, post: null, otherPosts: [] });
          return;
        }
        const json = await res.json();
        if (mounted && json?.post) {
          setState({
            loading: false,
            notFound: false,
            post: json.post,
            otherPosts: Array.isArray(json.otherPosts) ? json.otherPosts : [],
          });
        } else if (mounted) {
          setState({ loading: false, notFound: true, post: null, otherPosts: [] });
        }
      })
      .catch(() => {
        if (mounted) {
          setState({ loading: false, notFound: true, post: null, otherPosts: [] });
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const { post, otherPosts, loading, notFound } = state;

  usePageMeta(
    post ? `${post.title} — Insights` : 'Engineering Insights | Adimire Ent',
    post?.excerpt
  );

  if (loading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-slate-300">
        Loading article...
      </div>
    );
  }

  if (notFound || !post) {
    return <NotFoundPage embedded />;
  }

  const tags = parseJsonSafe<string[]>(post.tags, []);
  const publishedDate = post.publishedAt ? new Date(post.publishedAt) : new Date();
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Organization', name: post.author },
    datePublished: publishedDate.toISOString(),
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
            <div>Published: {formatDate(publishedDate)}</div>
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
