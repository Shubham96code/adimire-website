'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { Plus, Edit2, Trash2, Loader2, CheckCircle2, AlertCircle, ExternalLink, X } from 'lucide-react';
import { parseJsonSafe } from '@/lib/utils';

interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  category: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string | string[];
  deliverables: string | string[];
  pricingGuide: string | null;
  isFeatured: boolean;
  order: number;
}

const emptyService = {
  slug: '',
  title: '',
  tagline: '',
  category: 'Core Engineering',
  shortDesc: '',
  fullDesc: '',
  icon: 'Cpu',
  featuresText: '',
  deliverablesText: '',
  pricingGuide: '',
  isFeatured: false,
  order: 0,
};

export default function ServicesManagerClient({ userRole }: { userRole: 'ADMIN' | 'EDITOR' }) {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyService);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/services');
      const data = await res.json();
      if (res.ok) setServices(data.services || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyService, order: services.length });
    setModalOpen(true);
  };

  const openEdit = (s: ServiceRow) => {
    setEditingId(s.id);
    setForm({
      slug: s.slug,
      title: s.title,
      tagline: s.tagline || '',
      category: s.category,
      shortDesc: s.shortDesc,
      fullDesc: s.fullDesc,
      icon: s.icon,
      featuresText: parseJsonSafe<string[]>(s.features, []).join('\n'),
      deliverablesText: parseJsonSafe<string[]>(s.deliverables, []).join('\n'),
      pricingGuide: s.pricingGuide || '',
      isFeatured: s.isFeatured,
      order: s.order,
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
      tagline: form.tagline.trim() || null,
      category: form.category.trim(),
      shortDesc: form.shortDesc.trim(),
      fullDesc: form.fullDesc.trim(),
      icon: form.icon.trim() || 'Cpu',
      features: form.featuresText.split('\n').map((l) => l.trim()).filter(Boolean),
      deliverables: form.deliverablesText.split('\n').map((l) => l.trim()).filter(Boolean),
      pricingGuide: form.pricingGuide.trim() || null,
      isFeatured: form.isFeatured,
      order: Number(form.order) || 0,
    };

    try {
      const res = await apiFetch(editingId ? `/api/services/${editingId}` : '/api/services', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save service.');

      setModalOpen(false);
      setFeedback({ type: 'success', text: editingId ? 'Service updated.' : 'Service created.' });
      await fetchServices();
    } catch (err: unknown) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete service "${title}"?`)) return;
    const res = await apiFetch(`/api/services/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      setFeedback({ type: 'success', text: `Deleted "${title}".` });
    } else {
      setFeedback({ type: 'error', text: data.error || 'Delete failed.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            {userRole} CMS
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Engineering Services CMS
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Manage dedicated service offerings displayed on `/services` and `/services/[slug]`.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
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
          Loading services...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    {s.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">#{s.order + 1}</span>
                </div>
                <h3 className="text-base font-bold text-[#0A1628]">{s.title}</h3>
                {s.tagline && <div className="text-xs font-medium text-blue-600">{s.tagline}</div>}
                <p className="text-xs text-slate-600 line-clamp-3">{s.shortDesc}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/services/${s.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  <span>View Page</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(s)}
                    className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    title="Edit service"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  {userRole === 'ADMIN' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(s.id, s.title)}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Delete service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#0A1628]">
                {editingId ? 'Edit Service' : 'New Engineering Service'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Service Title *</label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Slug *</label>
                  <input
                    required
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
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
                  <label className="block font-semibold text-[#0A1628] mb-1">Pricing / Engagement Guide</label>
                  <input
                    type="text"
                    value={form.pricingGuide}
                    onChange={(e) => setForm({ ...form, pricingGuide: e.target.value })}
                    placeholder="Fixed Scope / Milestone"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.shortDesc}
                  onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Full Architectural Description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.fullDesc}
                  onChange={(e) => setForm({ ...form, fullDesc: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A1628]">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  />
                  <span>Featured on Home</span>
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
                    {saving ? 'Saving...' : 'Save Service'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
