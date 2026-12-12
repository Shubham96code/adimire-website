'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, apiUrl } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import {
  UserCheck,
  Mail,
  Phone,
  Link as LinkIcon,
  RefreshCw,
  Loader2,
  Trash2,
  Download,
  CheckCircle2,
} from 'lucide-react';

interface JobApplicationRow {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string | null;
  resumeFileName: string | null;
  resumeFilePath: string | null;
  resumeText: string | null;
  coverLetter: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
  career: {
    id: string;
    title: string;
    department: string;
  };
}

const APP_STATUSES = ['PENDING', 'REVIEWING', 'INTERVIEW', 'ACCEPTED', 'REJECTED'];

export default function ApplicationsManagerClient() {
  const [applications, setApplications] = useState<JobApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; fullName: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/applications');
      const data = await res.json();
      if (res.ok) {
        const list: JobApplicationRow[] = data.applications || [];
        setApplications(list);
        const notesInit: Record<string, string> = {};
        list.forEach((a) => {
          notesInit[a.id] = a.notes || '';
        });
        setNotesMap(notesInit);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleStatusChange = async (id: string, status: string) => {
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
        showToast(`Status updated to ${status}`);
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async (id: string) => {
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes: notesMap[id] || '' }),
      });
      if (res.ok) {
        showToast('Reviewer notes saved');
      }
    } finally {
      setSavingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/applications/${deleteTarget.id}`, { method: 'DELETE' });
      if (res.ok) {
        setApplications((prev) => prev.filter((a) => a.id !== deleteTarget.id));
        showToast('Application deleted');
        setDeleteTarget(null);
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
            Candidate Tracking
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Job & Internship Applications
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Track candidate pipeline statuses, reviewer feedback, and securely download uploaded resumes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {toast}
            </span>
          )}
          <button
            type="button"
            onClick={fetchApplications}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading applications...
        </div>
      ) : applications.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
          <UserCheck className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          No candidate applications received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#0A1628]">{app.fullName}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {app.career?.title || 'Role'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {app.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {app.phone}
                    </span>
                    {app.portfolioUrl && (
                      <a
                        href={app.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline font-mono"
                      >
                        <LinkIcon className="w-3.5 h-3.5" />
                        <span>Portfolio / GitHub</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {app.resumeFilePath && (
                    <a
                      href={apiUrl(`/api/applications/${app.id}/resume`)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{app.resumeFileName || 'Download Resume'}</span>
                    </a>
                  )}
                  <select
                    disabled={savingId === app.id}
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-semibold text-[#0A1628]"
                  >
                    {APP_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget({ id: app.id, fullName: app.fullName })}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                    title="Delete application"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {(app.coverLetter || app.resumeText) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {app.coverLetter && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="font-mono text-[10px] uppercase text-slate-500 mb-1">
                        Cover Note
                      </div>
                      <p className="text-slate-700 whitespace-pre-line">{app.coverLetter}</p>
                    </div>
                  )}
                  {app.resumeText && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="font-mono text-[10px] uppercase text-slate-500 mb-1">
                        Experience / Resume Summary
                      </div>
                      <p className="text-slate-700 whitespace-pre-line">{app.resumeText}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <input
                  type="text"
                  value={notesMap[app.id] || ''}
                  onChange={(e) =>
                    setNotesMap((prev) => ({ ...prev, [app.id]: e.target.value }))
                  }
                  placeholder="Internal reviewer assessment notes..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={savingId === app.id}
                  onClick={() => handleSaveNotes(app.id)}
                  className="px-4 py-2 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
                >
                  Save Notes
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Job Application?"
        description={`Remove the application submitted by "${deleteTarget?.fullName || ''}"? This cannot be undone.`}
        confirmLabel="Delete Application"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
