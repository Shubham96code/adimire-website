'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import {
  Search,
  RefreshCw,
  Trash2,
  Loader2,
  Mail,
  Phone,
  Building2,
  CheckCircle2,
  Plus,
} from 'lucide-react';

interface LeadActivity {
  id: string;
  action: string;
  notes: string | null;
  performedBy: string | null;
  createdAt: string;
}

interface LeadRow {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  source: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
  activities: LeadActivity[];
}

export default function InquiriesManagerClient() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [noteInputs, setNoteInputs] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LeadRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const statuses = [
    'NEW',
    'CONTACTED',
    'IN_DISCUSSION',
    'PROPOSAL_SENT',
    'WON',
    'CLOSED',
  ];

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());

      const res = await apiFetch(`/api/leads?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setLeads(data.leads || []);
      } else {
        showToast(data.error || 'Failed to load inquiries', 'error');
      }
    } catch {
      showToast('Network error while loading inquiries', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        await fetchLeads();
        showToast(`Inquiry updated to ${newStatus.replace(/_/g, ' ')}`);
      } else {
        showToast(data.error || 'Failed to update status', 'error');
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleAddNote = async (id: string) => {
    const note = (noteInputs[id] || '').trim();
    if (!note) return;
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newActivityNote: note, notes: note }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setNoteInputs((prev) => ({ ...prev, [id]: '' }));
        await fetchLeads();
        showToast('Activity note recorded');
      } else {
        showToast(data.error || 'Failed to record note', 'error');
      }
    } finally {
      setSavingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/leads/${deleteTarget.id}`, { method: 'DELETE' });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== deleteTarget.id));
        showToast('Inquiry deleted');
        setDeleteTarget(null);
      } else {
        showToast('Failed to delete inquiry', 'error');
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
            Project Inquiry Pipeline
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Inquiries & Lead Management
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Review incoming contact inquiries, update engagement stages, and log scoping notes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono ${
                toast.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {toast.text}
            </span>
          )}
          <button
            type="button"
            onClick={fetchLeads}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {['ALL', ...statuses].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-colors ${
                statusFilter === st
                  ? 'bg-[#0A1628] text-white border-[#0A1628]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Inquiries List */}
      {loading ? (
        <div className="py-16 text-center text-slate-500 text-xs font-mono">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading project inquiries...
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
          No inquiries match the selected filters.
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#0A1628]">{lead.fullName}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {lead.service}
                    </span>
                    {lead.budget && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {lead.budget}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {lead.email}
                    </span>
                    {lead.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {lead.phone}
                      </span>
                    )}
                    {lead.company && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {lead.company}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    disabled={savingId === lead.id}
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-semibold text-[#0A1628]"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(lead)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete inquiry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {lead.message}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={noteInputs[lead.id] || ''}
                  onChange={(e) =>
                    setNoteInputs((prev) => ({ ...prev, [lead.id]: e.target.value }))
                  }
                  placeholder="Add scoping note or call log..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={savingId === lead.id}
                  onClick={() => handleAddNote(lead.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Note</span>
                </button>
              </div>

              {lead.activities.length > 0 && (
                <div className="pt-2 space-y-1">
                  {lead.activities.slice(0, 3).map((act) => (
                    <div
                      key={act.id}
                      className="text-[11px] font-mono text-slate-500 flex items-center justify-between gap-2"
                    >
                      <span className="truncate">
                        • <strong className="text-[#0A1628]">{act.action}</strong>
                        {act.notes ? `: ${act.notes}` : ''} ({act.performedBy || 'system'})
                      </span>
                      <span className="shrink-0">
                        {new Date(act.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project Inquiry?"
        description={`Permanently delete inquiry from "${deleteTarget?.fullName || ''}" (${deleteTarget?.email || ''})? This removes its scoping history too.`}
        confirmLabel="Delete Inquiry"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
