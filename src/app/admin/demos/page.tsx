'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  Trash2,
  Clock,
  Loader2,
  Building,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { formatDate, formatRelativeTime } from '@/lib/utils';

interface DemoRequest {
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
  notes: string | null;
  createdAt: string;
}

export default function AdminDemosPage() {
  const [demos, setDemos] = useState<DemoRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const statusOptions = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

  const fetchDemos = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/demos');
      const data = await res.json();
      if (res.ok) {
        setDemos(data.demos || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemos();
  }, []);

  const handleStatusChange = async (demoId: string, newStatus: string) => {
    setUpdatingId(demoId);
    try {
      const res = await fetch(`/api/demos/${demoId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setDemos((prev) =>
          prev.map((d) => (d.id === demoId ? { ...d, status: newStatus } : d))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (demoId: string) => {
    if (!confirm('Are you sure you want to delete this demo request?')) return;
    try {
      const res = await fetch(`/api/demos/${demoId}`, { method: 'DELETE' });
      if (res.ok) {
        setDemos((prev) => prev.filter((d) => d.id !== demoId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Product Demo Schedules</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Manage live walkthrough sessions for PropSpace, KisanSetu, MedPulse, and DineFlow.
          </p>
        </div>

        <button
          onClick={fetchDemos}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold glass-button text-text-primary"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Loading scheduled demonstrations...</span>
        </div>
      ) : demos.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white shadow-sm">
          <Calendar className="w-10 h-10 text-text-secondary mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-bold text-text-primary mb-1">No demo requests booked</h3>
          <p className="text-xs text-text-secondary">New requests from the website will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {demos.map((d) => (
            <div
              key={d.id}
              className="glass-panel-heavy rounded-3xl p-6 border border-white flex flex-col justify-between space-y-4 shadow-glass-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-accent-orange px-2.5 py-1 rounded-full bg-accent-peach border border-orange-200">
                    {d.product}
                  </span>
                  <select
                    value={d.status}
                    disabled={updatingId === d.id}
                    onChange={(e) => handleStatusChange(d.id, e.target.value)}
                    className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-xs font-mono text-text-primary focus:outline-none shadow-sm"
                  >
                    {statusOptions.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <h3 className="text-lg font-bold text-text-primary mb-1">{d.fullName}</h3>
                <div className="space-y-1 text-xs font-mono text-text-secondary mb-4">
                  {d.company && (
                    <div className="flex items-center gap-1.5 text-text-primary">
                      <Building className="w-3.5 h-3.5 text-accent-orange" />
                      <span>{d.company}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent-orange" />
                    <span>{d.email}</span>
                  </div>
                  {d.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{d.phone}</span>
                    </div>
                  )}
                </div>

                {d.preferredDate && (
                  <div className="p-3 rounded-2xl bg-white border border-slate-100 text-xs font-mono text-text-secondary mb-3 flex items-center justify-between shadow-sm">
                    <span>Preferred Date:</span>
                    <span className="text-text-primary font-bold">{d.preferredDate}</span>
                  </div>
                )}

                {d.message && (
                  <p className="text-xs text-text-secondary bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                    &ldquo;{d.message}&rdquo;
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-text-secondary">
                <span>Received {formatRelativeTime(d.createdAt)}</span>
                <button
                  onClick={() => handleDelete(d.id)}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete demo"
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
