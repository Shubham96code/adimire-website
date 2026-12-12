'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import {
  Plus,
  Edit2,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  X,
  FileText,
  Settings,
  Search,
  Eye,
} from 'lucide-react';
import { parseJsonSafe } from '@/lib/utils';

interface BlogRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  author: string;
  readTime: string;
  category: string;
  tags: string | string[];
  isPublished: boolean;
  publishedAt: string;
}

const emptyArticle = {
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  coverImage: '/images/cloud-technology.webp',
  author: 'Adimire Engineering Team',
  readTime: '6 min read',
  category: 'Architecture',
  tagsText: 'Next.js, Security, Architecture',
  isPublished: true,
};

export default function ContentManagerClient({ userRole }: { userRole: 'ADMIN' | 'EDITOR' }) {
  const [posts, setPosts] = useState<BlogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyArticle);
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT'>('ALL');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (statusFilter === 'PUBLISHED' && !post.isPublished) return false;
      if (statusFilter === 'DRAFT' && post.isPublished) return false;
      if (!q) return true;
      return [post.title, post.category, post.slug, post.author, post.excerpt].some((v) =>
        v.toLowerCase().includes(q)
      );
    });
  }, [posts, searchQuery, statusFilter]);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/blogs');
      const data = await res.json();
      if (res.ok) setPosts(data.posts || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyArticle);
    setModalOpen(true);
  };

  const openEdit = (post: BlogRow) => {
    setEditingId(post.id);
    const tags = parseJsonSafe<string[]>(post.tags, []);
    setForm({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage || '/images/cloud-technology.webp',
      author: post.author,
      readTime: post.readTime,
      category: post.category,
      tagsText: tags.join(', '),
      isPublished: post.isPublished,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      slug: form.slug.trim().toLowerCase(),
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      coverImage: form.coverImage.trim() || '/images/cloud-technology.webp',
      author: form.author.trim() || 'Adimire Engineering Team',
      readTime: form.readTime.trim() || '5 min read',
      category: form.category.trim(),
      tags: form.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      isPublished: form.isPublished,
    };

    try {
      const url = editingId ? `/api/blogs/${editingId}` : '/api/blogs';
      const method = editingId ? 'PUT' : 'POST';
      const res = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save article.');

      setModalOpen(false);
      setFeedback({
        type: 'success',
        text: editingId ? 'Article updated.' : 'Article published to database.',
      });
      await fetchPosts();
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/blogs/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setFeedback({ type: 'success', text: `Deleted "${deleteTarget.title}".` });
        setDeleteTarget(null);
      } else {
        setFeedback({ type: 'error', text: data.error || 'Unable to delete article.' });
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Editorial Publishing
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Insights & Website Content CMS
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Author, publish, and organize engineering articles appearing at `/insights`.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {userRole === 'ADMIN' && (
            <Link
              href="/admin/settings"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
            >
              <Settings className="w-4 h-4" />
              <span>Global Site Settings</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setShowPreview(false);
              openCreate();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Article</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search insights by title, category, slug, or author..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:border-blue-600 outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PUBLISHED' | 'DRAFT')}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628]"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published Only</option>
          <option value="DRAFT">Drafts Only</option>
        </select>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading articles...
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-xs text-slate-500">
          No matching articles found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    <FileText className="w-3 h-3" />
                    {post.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${
                      post.isPublished
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {post.isPublished ? 'PUBLISHED' : 'DRAFT'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0A1628]">{post.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
                <div className="text-[11px] font-mono text-slate-400">
                  {post.author} • {post.readTime} • /insights/{post.slug}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/insights/${post.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                  title="Preview article"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setShowPreview(false);
                    openEdit(post);
                  }}
                  className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  title="Edit article"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {userRole === 'ADMIN' && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget({ id: post.id, title: post.title })}
                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                    title="Delete article"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#0A1628]">
                {editingId ? 'Edit Insight Article' : 'Publish New Insight Article'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                  {showPreview ? 'Back to Editor' : 'Preview'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {showPreview && (
              <div className="rounded-2xl bg-[#0A1628] text-white p-6 space-y-3 border border-slate-800">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  <span>{form.category || 'Category'}</span>
                  <span>&bull;</span>
                  <span>{form.readTime}</span>
                  <span>&bull;</span>
                  <span>{form.isPublished ? 'Will Publish Live' : 'Saved as Draft'}</span>
                </div>
                <h3 className="text-xl font-bold">{form.title || 'Untitled Article'}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {form.excerpt || 'Short excerpt will appear here...'}
                </p>
                <div className="pt-3 border-t border-white/10 text-xs text-slate-200 whitespace-pre-line max-h-48 overflow-y-auto">
                  {form.content || 'Article body preview...'}
                </div>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Headline *</label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Slug (lowercase-hyphens) *</label>
                  <input
                    required
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="zero-trust-rbac-architecture"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Category *</label>
                  <input
                    required
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Read Time</label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Summary Excerpt (min 15 chars) *</label>
                <textarea
                  required
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Markdown Body (min 40 chars) *</label>
                <textarea
                  required
                  rows={7}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={form.tagsText}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Author</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A1628]">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  />
                  <span>Publish Immediately</span>
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white font-semibold disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Article'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Insight Article?"
        description={`Permanently delete "${deleteTarget?.title || ''}"? This cannot be undone.`}
        confirmLabel="Delete Article"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
