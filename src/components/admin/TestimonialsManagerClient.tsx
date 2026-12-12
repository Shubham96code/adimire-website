import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from './ConfirmDialog';
import {
  Plus,
  Edit2,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Search,
  Star,
  Quote,
  X,
  Eye,
} from 'lucide-react';

interface TestimonialRow {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  rating: number;
  avatarUrl: string | null;
  isPublished: boolean;
  order: number;
}

const emptyTestimonial = {
  authorName: '',
  authorRole: '',
  company: '',
  quote: '',
  rating: 5,
  avatarUrl: '',
  isPublished: true,
  order: 0,
};

export default function TestimonialsManagerClient({ userRole }: { userRole: 'ADMIN' | 'EDITOR' }) {
  const [items, setItems] = useState<TestimonialRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT'>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyTestimonial);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/testimonials');
      const data = await res.json();
      if (res.ok) setItems(data.testimonials || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyTestimonial);
    setShowPreview(false);
    setModalOpen(true);
  };

  const openEdit = (t: TestimonialRow) => {
    setEditingId(t.id);
    setForm({
      authorName: t.authorName,
      authorRole: t.authorRole,
      company: t.company,
      quote: t.quote,
      rating: t.rating || 5,
      avatarUrl: t.avatarUrl || '',
      isPublished: t.isPublished,
      order: t.order || 0,
    });
    setShowPreview(false);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await apiFetch(editingId ? `/api/testimonials/${editingId}` : '/api/testimonials', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save testimonial.');
      setFeedback({ type: 'success', text: 'Testimonial saved successfully.' });
      setModalOpen(false);
      await loadTestimonials();
    } catch (err: unknown) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Unable to save.' });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (t: TestimonialRow) => {
    const res = await apiFetch(`/api/testimonials/${t.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName: t.authorName,
        authorRole: t.authorRole,
        company: t.company,
        quote: t.quote,
        rating: t.rating,
        avatarUrl: t.avatarUrl || '',
        isPublished: !t.isPublished,
        order: t.order,
      }),
    });
    if (res.ok) {
      setFeedback({
        type: 'success',
        text: `Testimonial ${t.isPublished ? 'moved to Draft' : 'published to Homepage'}.`,
      });
      await loadTestimonials();
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/testimonials/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Failed to delete testimonial.' });
      } else {
        setFeedback({ type: 'success', text: 'Testimonial deleted.' });
        await loadTestimonials();
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const filtered = items.filter((item) => {
    if (statusFilter === 'PUBLISHED' && !item.isPublished) return false;
    if (statusFilter === 'DRAFT' && item.isPublished) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.authorName.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.quote.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Editorial &amp; Social Proof CMS
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Testimonials Manager
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Published testimonials appear automatically on the public homepage (`/`) above the CTA band.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by author, company, or quote..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PUBLISHED' | 'DRAFT')}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628]"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published Only</option>
          <option value="DRAFT">Drafts Only</option>
        </select>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading testimonials...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-2 text-xs text-slate-500">
          <Quote className="w-7 h-7 mx-auto text-slate-300" />
          <div className="font-semibold text-[#0A1628]">No Testimonials Found</div>
          <p>Use &ldquo;Add Testimonial&rdquo; to publish a verified quote to the homepage.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl p-6 bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(t)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                      t.isPublished ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {t.isPublished ? 'PUBLISHED' : 'DRAFT'}
                  </button>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="text-sm font-bold text-[#0A1628]">{t.authorName}</div>
                  <div className="text-[11px] font-mono text-slate-500">
                    {t.authorRole} • {t.company}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-600 transition-colors"
                  aria-label="Edit testimonial"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {userRole === 'ADMIN' && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(t)}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                    aria-label="Delete testimonial"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-[#0A1628]">
                {editingId ? 'Edit Testimonial' : 'Add New Testimonial'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0A1628] inline-flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showPreview ? 'Edit Form' : 'Preview'}</span>
                </button>
                <button type="button" onClick={() => setModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {showPreview ? (
              <div className="rounded-2xl bg-[#071122] text-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-5 h-5 text-cyan-300" />
                  <div className="flex gap-0.5 text-amber-300">
                    {Array.from({ length: Number(form.rating) || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">&ldquo;{form.quote || 'Preview quote...'}&rdquo;</p>
                <div className="pt-3 border-t border-white/10">
                  <div className="text-sm font-semibold">{form.authorName || 'Author Name'}</div>
                  <div className="text-xs font-mono text-cyan-200">
                    {form.authorRole || 'Role'} • {form.company || 'Organization'}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Author Name *</label>
                    <input
                      type="text"
                      required
                      value={form.authorName}
                      onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Role / Title *</label>
                    <input
                      type="text"
                      required
                      value={form.authorRole}
                      onChange={(e) => setForm({ ...form, authorRole: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Company *</label>
                    <input
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Rating (1–5)</label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={form.rating}
                      onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Order</label>
                    <input
                      type="number"
                      min={0}
                      value={form.order}
                      onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A1628] uppercase mb-1">Quote *</label>
                  <textarea
                    rows={4}
                    required
                    value={form.quote}
                    onChange={(e) => setForm({ ...form, quote: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <label className="inline-flex items-center gap-2 font-semibold text-[#0A1628]">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  />
                  <span>Publish directly to public website</span>
                </label>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white font-semibold flex items-center gap-2"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{editingId ? 'Save Changes' : 'Create Testimonial'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        description={`Are you sure you want to permanently remove "${deleteTarget?.authorName || 'this entry'}"?`}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
