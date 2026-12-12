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
  Search,
  Eye,
} from 'lucide-react';
import { parseJsonSafe } from '@/lib/utils';

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  projectType: string;
  status: string;
  category: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  results: string | string[];
  techStack: string | string[];
  screenshots: string | string[];
  liveUrl: string | null;
  isFeatured: boolean;
  order: number;
}

const emptyForm = {
  slug: '',
  title: '',
  clientName: 'Adimire R&D Division (Internal Concept)',
  projectType: 'INTERNAL_PROTOTYPE',
  status: 'PROTOTYPE',
  category: 'Enterprise Software',
  industry: 'Technology',
  description: '',
  challenge: '',
  solution: '',
  resultsText: '',
  techStackText: 'Next.js, TypeScript, PostgreSQL',
  liveUrl: '',
  isFeatured: false,
  order: 0,
};

export default function PortfolioManagerClient({ userRole }: { userRole: 'ADMIN' | 'EDITOR' }) {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      if (!q) return true;
      return [p.title, p.slug, p.industry, p.category, p.description].some((v) =>
        v.toLowerCase().includes(q)
      );
    });
  }, [projects, searchQuery, statusFilter]);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/portfolio');
      const data = await res.json();
      if (res.ok) setProjects(data.projects || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, order: projects.length });
    setModalOpen(true);
  };

  const openEdit = (p: ProjectRow) => {
    setEditingId(p.id);
    const resultsArr = parseJsonSafe<string[]>(p.results, []);
    const techArr = parseJsonSafe<string[]>(p.techStack, []);
    setForm({
      slug: p.slug,
      title: p.title,
      clientName: p.clientName,
      projectType: p.projectType || 'INTERNAL_PROTOTYPE',
      status: p.status || 'PROTOTYPE',
      category: p.category,
      industry: p.industry,
      description: p.description,
      challenge: p.challenge,
      solution: p.solution,
      resultsText: resultsArr.join('\n'),
      techStackText: techArr.join(', '),
      liveUrl: p.liveUrl || '',
      isFeatured: p.isFeatured,
      order: p.order,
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
      clientName: form.clientName.trim(),
      projectType: form.projectType,
      status: form.status,
      category: form.category.trim(),
      industry: form.industry.trim(),
      description: form.description.trim(),
      challenge: form.challenge.trim(),
      solution: form.solution.trim(),
      results: form.resultsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      techStack: form.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      screenshots: ['/images/modern-architecture.webp'],
      liveUrl: form.liveUrl.trim() || null,
      isFeatured: form.isFeatured,
      order: Number(form.order) || 0,
    };

    try {
      const url = editingId ? `/api/portfolio/${editingId}` : '/api/portfolio';
      const method = editingId ? 'PUT' : 'POST';
      const res = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save project.');

      setModalOpen(false);
      setFeedback({
        type: 'success',
        text: editingId ? 'Portfolio project updated.' : 'Portfolio project created.',
      });
      await fetchProjects();
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save project.',
      });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setFeedback(null);
    try {
      const res = await apiFetch(`/api/portfolio/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setFeedback({ type: 'success', text: `Deleted "${deleteTarget.title}".` });
        setDeleteTarget(null);
      } else {
        setFeedback({ type: 'error', text: data.error || 'Delete rejected.' });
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
            {userRole} CMS
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Portfolio & Prototype Registry
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Clearly label internal prototypes, concept platforms, and reference architectures without fabricated client claims.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowPreview(false);
            openCreate();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Portfolio Entry</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, industry, category, or slug..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:border-blue-600 outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628]"
        >
          <option value="ALL">All Statuses</option>
          <option value="LIVE">LIVE</option>
          <option value="PROTOTYPE">PROTOTYPE</option>
          <option value="IN_DEVELOPMENT">IN_DEVELOPMENT</option>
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
          Loading portfolio entries...
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-xs text-slate-500">
          No matching portfolio entries found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((p) => {
            const tech = parseJsonSafe<string[]>(p.techStack, []);
            return (
              <div
                key={p.id}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {p.projectType}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A1628]">{p.title}</h3>
                  <div className="text-[11px] font-mono text-slate-500">
                    {p.industry} • /{p.slug}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3">{p.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[10px] font-mono text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/portfolio/${p.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    <span>Preview</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowPreview(false);
                        openEdit(p);
                      }}
                      className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {userRole === 'ADMIN' && (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget({ id: p.id, title: p.title })}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#0A1628]">
                {editingId ? 'Edit Portfolio Entry' : 'New Portfolio Entry'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-600" />
                  {showPreview ? 'Hide Preview' : 'Preview'}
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
              <div className="rounded-2xl bg-[#0A1628] text-white p-5 space-y-2 border border-slate-800">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  <span>{form.projectType}</span>
                  <span>&bull;</span>
                  <span>{form.status}</span>
                  <span>&bull;</span>
                  <span>{form.industry}</span>
                </div>
                <h3 className="text-lg font-bold">{form.title || 'Project Title'}</h3>
                <p className="text-xs text-slate-300">{form.description || 'Overview...'}</p>
                <div className="text-[11px] font-mono text-slate-400">
                  Stack: {form.techStackText}
                </div>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Title *</label>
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
                    placeholder="propspace-prototype"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Project Type *</label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="INTERNAL_PROTOTYPE">INTERNAL_PROTOTYPE</option>
                    <option value="CONCEPT_PLATFORM">CONCEPT_PLATFORM</option>
                    <option value="REFERENCE_ARCHITECTURE">REFERENCE_ARCHITECTURE</option>
                    <option value="CLIENT_WORK">CLIENT_WORK</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Project Status *</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="PROTOTYPE">PROTOTYPE</option>
                    <option value="IN_DEVELOPMENT">IN_DEVELOPMENT</option>
                    <option value="LIVE_DEMO">LIVE_DEMO</option>
                    <option value="COMPLETED">COMPLETED</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Attribution / Division *</label>
                  <input
                    required
                    type="text"
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Industry *</label>
                  <input
                    required
                    type="text"
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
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
                  <label className="block font-semibold text-[#0A1628] mb-1">Demo URL (optional)</label>
                  <input
                    type="text"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    placeholder="/demo"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Overview Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Engineering Challenge *</label>
                  <textarea
                    required
                    rows={3}
                    value={form.challenge}
                    onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Architecture Solution *</label>
                  <textarea
                    required
                    rows={3}
                    value={form.solution}
                    onChange={(e) => setForm({ ...form, solution: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={form.techStackText}
                  onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">
                  Architecture Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.resultsText}
                  onChange={(e) => setForm({ ...form, resultsText: e.target.value })}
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
                  <span>Featured Entry</span>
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
                    {saving ? 'Saving...' : 'Save Portfolio Entry'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Portfolio Entry?"
        description={`Permanently delete "${deleteTarget?.title || ''}" from the portfolio registry?`}
        confirmLabel="Delete Entry"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
