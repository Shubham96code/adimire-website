'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import {
  LifeBuoy,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Send,
  Mail,
} from 'lucide-react';

interface TicketReply {
  id: string;
  authorName: string;
  authorRole: string;
  message: string;
  createdAt: string;
}

interface AdminSupportRow {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  description: string;
  adminNotes: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    company: string | null;
  };
  replies: TicketReply[];
}

const TICKET_STATUSES = ['OPEN', 'IN_PROGRESS', 'WAITING_CLIENT', 'RESOLVED', 'CLOSED'];
const TICKET_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

export default function SupportManagerClient() {
  const [tickets, setTickets] = useState<AdminSupportRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminSupportRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [replyMap, setReplyMap] = useState<Record<string, string>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (priorityFilter !== 'ALL') params.set('priority', priorityFilter);

      const res = await apiFetch(`/api/support?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        const list: AdminSupportRow[] = data.tickets || [];
        setTickets(list);
        const initNotes: Record<string, string> = {};
        list.forEach((t) => {
          initNotes[t.id] = t.adminNotes || '';
        });
        setNotesMap(initNotes);
      } else {
        showToast(data.error || 'Failed to load tickets.', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const handlePatch = async (
    id: string,
    patch: { status?: string; priority?: string; adminNotes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/support/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');

      setTickets((prev) => prev.map((t) => (t.id === id ? data.ticket : t)));
      showToast('Ticket updated.');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Unable to update ticket.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleReply = async (id: string) => {
    const message = (replyMap[id] || '').trim();
    if (!message) return;
    setSavingId(id);
    try {
      const res = await apiFetch(`/api/support/${id}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send reply.');

      setReplyMap((prev) => ({ ...prev, [id]: '' }));
      showToast('Reply sent to client.');
      await loadTickets();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Unable to send reply.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/support/${deleteTarget.id}`, { method: 'DELETE' });
      if (res.ok) {
        setTickets((prev) => prev.filter((t) => t.id !== deleteTarget.id));
        showToast('Support ticket deleted.');
        setDeleteTarget(null);
      } else {
        showToast('Failed to delete support ticket.', 'error');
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
            Client Support Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Support Management Desk
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Respond to client support tickets, adjust priorities, and resolve active engineering issues.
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
              {toast.type === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              {toast.text}
            </span>
          )}
          <button
            type="button"
            onClick={loadTickets}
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
          {['ALL', ...TICKET_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-colors ${
                statusFilter === st
                  ? 'bg-[#0A1628] text-white border-[#0A1628]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono font-semibold text-[#0A1628]"
        >
          <option value="ALL">ALL PRIORITIES</option>
          {TICKET_PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading support tickets...
        </div>
      ) : tickets.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
          <LifeBuoy className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          No support tickets match the selected filters.
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-[#0A1628]">{ticket.subject}</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {ticket.category.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {ticket.user.name} ({ticket.user.email})
                    </span>
                    {ticket.user.company && <span>• {ticket.user.company}</span>}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    disabled={savingId === ticket.id}
                    value={ticket.priority}
                    onChange={(e) => handlePatch(ticket.id, { priority: e.target.value })}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-semibold text-[#0A1628]"
                  >
                    {TICKET_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>

                  <select
                    disabled={savingId === ticket.id}
                    value={ticket.status}
                    onChange={(e) => handlePatch(ticket.id, { status: e.target.value })}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono font-semibold text-[#0A1628]"
                  >
                    {TICKET_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(ticket)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                    title="Delete ticket"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {ticket.description}
              </div>

              {ticket.replies.length > 0 && (
                <div className="space-y-2">
                  {ticket.replies.map((rep) => (
                    <div
                      key={rep.id}
                      className={`p-3 rounded-xl border text-xs ${
                        rep.authorRole === 'ADMIN'
                          ? 'bg-blue-50/70 border-blue-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold text-[#0A1628] mb-1">
                        {rep.authorName} ({rep.authorRole}) •{' '}
                        {new Date(rep.createdAt).toLocaleDateString('en-IN')}
                      </div>
                      <p className="text-slate-700 whitespace-pre-line">{rep.message}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
                <div className="lg:col-span-7 flex gap-2">
                  <input
                    type="text"
                    value={replyMap[ticket.id] || ''}
                    onChange={(e) =>
                      setReplyMap((prev) => ({ ...prev, [ticket.id]: e.target.value }))
                    }
                    placeholder="Send official engineering reply to client..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingId === ticket.id}
                    onClick={() => handleReply(ticket.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </button>
                </div>

                <div className="lg:col-span-5 flex gap-2">
                  <input
                    type="text"
                    value={notesMap[ticket.id] || ''}
                    onChange={(e) =>
                      setNotesMap((prev) => ({ ...prev, [ticket.id]: e.target.value }))
                    }
                    placeholder="Internal admin note..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingId === ticket.id}
                    onClick={() =>
                      handlePatch(ticket.id, { adminNotes: notesMap[ticket.id] || '' })
                    }
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Support Ticket?"
        description={`Permanently remove ticket "${deleteTarget?.subject || ''}"? All reply threads on this ticket will be deleted.`}
        confirmLabel="Delete Ticket"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
