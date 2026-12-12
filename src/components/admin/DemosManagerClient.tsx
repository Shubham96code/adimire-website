'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { Calendar, Trash2, Loader2, Mail, Phone, Building2, RefreshCw, Search } from 'lucide-react';

interface DemoRequestRow {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  product: string;
  teamSize: string | null;
  preferredDate: string | null;
  message: string | null;
  status: string;
  createdAt: string;
}

export default function DemosManagerClient() {
  const [demos, setDemos] = useState<DemoRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteTarget, setDeleteTarget] = useState<DemoRequestRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchDemos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/demos');
      const data = await res.json();
      if (res.ok) setDemos(data.demos || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDemos();
  }, [fetchDemos]);

  const handleStatusChange = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      const res = await apiFetch(`/api/demos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setDemos((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/demos/${deleteTarget.id}`, { method: 'DELETE' });
      if (res.ok) {
        setDemos((prev) => prev.filter((d) => d.id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } finally {
      setDeleting(false);
    }
  };

  const filteredDemos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return demos.filter((d) => {
      if (statusFilter !== 'ALL' && d.status !== statusFilter) return false;
      if (!q) return true;
      return [d.fullName, d.email, d.company || '', d.product, d.message || ''].some((v) =>
        v.toLowerCase().includes(q)
      );
    });
  }, [demos, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Walkthrough Queue
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Platform Demo Requests
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Schedule and track walkthrough sessions for internal platform suites.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDemos}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, company, or suite..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:border-blue-600 outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628]"
        >
          <option value="ALL">All Statuses</option>
          {['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading demo requests...
        </div>
      ) : filteredDemos.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          No matching demo requests found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDemos.map((demo) => (
            <div
              key={demo.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-[#0A1628]">{demo.fullName}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    {demo.product}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {demo.email}
                  </span>
                  {demo.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {demo.phone}
                    </span>
                  )}
                  {demo.company && (
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {demo.company}
                    </span>
                  )}
                </div>
                {demo.message && <p className="text-xs text-slate-600 pt-1">{demo.message}</p>}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  disabled={updatingId === demo.id}
                  value={demo.status}
                  onChange={(e) => handleStatusChange(demo.id, e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-semibold text-[#0A1628]"
                >
                  {['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(demo)}
                  className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                  title="Delete demo request"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Demo Request?"
        description={`Remove the demo request from "${deleteTarget?.fullName || ''}" (${deleteTarget?.product || ''})? This action cannot be undone.`}
        confirmLabel="Delete Request"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
