'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import { Calendar, Trash2, Loader2, Mail, Phone, Building2, RefreshCw } from 'lucide-react';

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

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this demo request?')) return;
    const res = await apiFetch(`/api/demos/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setDemos((prev) => prev.filter((d) => d.id !== id));
    }
  };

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

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading demo requests...
        </div>
      ) : demos.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          No demo requests submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {demos.map((demo) => (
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
                  onClick={() => handleDelete(demo.id)}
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
    </div>
  );
}
