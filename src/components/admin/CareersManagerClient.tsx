'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { Plus, Edit2, Trash2, Loader2, CheckCircle2, AlertCircle, ExternalLink, X } from 'lucide-react';
import { parseJsonSafe } from '@/lib/utils';

interface CareerRow {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: 'FULL_TIME' | 'INTERNSHIP' | 'CONTRACT';
  experience: string;
  description: string;
  requirements: string | string[];
  responsibilities: string | string[];
  perks: string | string[];
  isActive: boolean;
  _count?: { applications: number };
}

const emptyCareer = {
  slug: '',
  title: '',
  department: 'Software Engineering',
  location: 'Narhe, Pune / Hybrid',
  type: 'FULL_TIME' as 'FULL_TIME' | 'INTERNSHIP' | 'CONTRACT',
  experience: '1-3 Years',
  description: '',
  requirementsText: 'TypeScript & Next.js fundamentals\nClean relational database modeling',
  responsibilitiesText: 'Design and build full-stack web modules\nCollaborate in code reviews and testing',
  perksText: 'Structured engineering mentorship\nPractical product architecture exposure',
  isActive: true,
};

export default function CareersManagerClient() {
  const [careers, setCareers] = useState<CareerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCareer);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchCareers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/careers');
      const data = await res.json();
      if (res.ok) setCareers(data.careers || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCareers();
  }, [fetchCareers]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyCareer);
    setModalOpen(true);
  };

  const openEdit = (c: CareerRow) => {
    setEditingId(c.id);
    setForm({
      slug: c.slug,
      title: c.title,
      department: c.department,
      location: c.location,
      type: c.type,
      experience: c.experience,
      description: c.description,
      requirementsText: parseJsonSafe<string[]>(c.requirements, []).join('\n'),
      responsibilitiesText: parseJsonSafe<string[]>(c.responsibilities, []).join('\n'),
      perksText: parseJsonSafe<string[]>(c.perks, []).join('\n'),
      isActive: c.isActive,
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
      department: form.department.trim(),
      location: form.location.trim(),
      type: form.type,
      experience: form.experience.trim(),
      description: form.description.trim(),
      requirements: form.requirementsText.split('\n').map((s) => s.trim()).filter(Boolean),
      responsibilities: form.responsibilitiesText.split('\n').map((s) => s.trim()).filter(Boolean),
      perks: form.perksText.split('\n').map((s) => s.trim()).filter(Boolean),
      isActive: form.isActive,
    };

    try {
      const res = await apiFetch(editingId ? `/api/careers/${editingId}` : '/api/careers', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save career opening.');

      setModalOpen(false);
      setFeedback({ type: 'success', text: editingId ? 'Job listing updated.' : 'Job listing created.' });
      await fetchCareers();
    } catch (err: unknown) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/careers/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        setCareers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
        setFeedback({ type: 'success', text: `Deleted "${deleteTarget.title}".` });
        setDeleteTarget(null);
      } else {
        setFeedback({ type: 'error', text: data.error || 'Delete failed.' });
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
            Recruitment Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Careers & Open Positions
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Publish accurate roles and internship programs in Narhe, Pune without guaranteed placement/PPO claims.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Job Opening</span>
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
          Loading job openings...
        </div>
      ) : (
        <div className="space-y-4">
          {careers.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    {job.type}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${
                      job.isActive
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {job.isActive ? 'OPEN' : 'PAUSED'}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {job._count?.applications ?? 0} applicants
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0A1628]">{job.title}</h3>
                <div className="text-xs text-slate-600">
                  {job.department} • {job.location} • Experience: {job.experience}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/careers/${job.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                  title="Preview job page"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(job)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  title="Edit opening"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: job.id, title: job.title })}
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                  title="Delete opening"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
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
                {editingId ? 'Edit Job Opening' : 'Create Job Opening'}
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
                  <label className="block font-semibold text-[#0A1628] mb-1">Role Title *</label>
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
                  <label className="block font-semibold text-[#0A1628] mb-1">Department *</label>
                  <input
                    required
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Employment Type *</label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        type: e.target.value as 'FULL_TIME' | 'INTERNSHIP' | 'CONTRACT',
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="FULL_TIME">FULL_TIME</option>
                    <option value="INTERNSHIP">INTERNSHIP</option>
                    <option value="CONTRACT">CONTRACT</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Location *</label>
                  <input
                    required
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Experience Range *</label>
                  <input
                    required
                    type="text"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0A1628] mb-1">Role Description (min 15 chars) *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Requirements (1 per line) *</label>
                  <textarea
                    required
                    rows={3}
                    value={form.requirementsText}
                    onChange={(e) => setForm({ ...form, requirementsText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0A1628] mb-1">Responsibilities (1 per line) *</label>
                  <textarea
                    required
                    rows={3}
                    value={form.responsibilitiesText}
                    onChange={(e) => setForm({ ...form, responsibilitiesText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 font-semibold text-[#0A1628]">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  />
                  <span>Active (Accepting Applications)</span>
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
                    {saving ? 'Saving...' : 'Save Opening'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Job Opening?"
        description={`Delete opening "${deleteTarget?.title || ''}"? Linked applications may be affected.`}
        confirmLabel="Delete Opening"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
