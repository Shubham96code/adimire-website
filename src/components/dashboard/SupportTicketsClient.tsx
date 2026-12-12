'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import {
  LifeBuoy,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Clock,
  RefreshCw,
} from 'lucide-react';

interface TicketReply {
  id: string;
  authorName: string;
  authorRole: string;
  message: string;
  createdAt: string;
}

interface SupportTicketRow {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  replies: TicketReply[];
}

const STATUS_STYLE: Record<string, string> = {
  OPEN: 'bg-blue-50 text-blue-700 border-blue-200',
  IN_PROGRESS: 'bg-sky-50 text-sky-700 border-sky-200',
  WAITING_CLIENT: 'bg-amber-50 text-amber-700 border-amber-200',
  RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CLOSED: 'bg-slate-100 text-slate-600 border-slate-200',
};

const PRIORITY_STYLE: Record<string, string> = {
  LOW: 'bg-slate-100 text-slate-600',
  MEDIUM: 'bg-blue-50 text-blue-700',
  HIGH: 'bg-amber-50 text-amber-700',
  URGENT: 'bg-rose-50 text-rose-700',
};

export default function SupportTicketsClient() {
  const [tickets, setTickets] = useState<SupportTicketRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [form, setForm] = useState({
    subject: '',
    category: 'TECHNICAL',
    priority: 'MEDIUM',
    description: '',
  });

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/support');
      const data = await res.json();
      if (res.ok) setTickets(data.tickets || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit support ticket.');

      setForm({ subject: '', category: 'TECHNICAL', priority: 'MEDIUM', description: '' });
      setMessage({ type: 'success', text: 'Support ticket created and queued for our team.' });
      await loadTickets();
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to create ticket.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = async (ticketId: string) => {
    const msg = (replyText[ticketId] || '').trim();
    if (!msg) return;
    setReplyingId(ticketId);
    setMessage(null);
    try {
      const res = await apiFetch(`/api/support/${ticketId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reply failed.');
      setReplyText((prev) => ({ ...prev, [ticketId]: '' }));
      await loadTickets();
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to post reply.',
      });
    } finally {
      setReplyingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {message && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center gap-3 ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* New Support Request Form */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2">
            <LifeBuoy className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">Open Support Request</h2>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Subject *
            </label>
            <input
              type="text"
              required
              minLength={4}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Concise summary of your question or issue"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="TECHNICAL">TECHNICAL</option>
                <option value="PROJECT_SCOPE">PROJECT SCOPE</option>
                <option value="BILLING">BILLING</option>
                <option value="ACCOUNT">ACCOUNT</option>
                <option value="GENERAL">GENERAL</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="URGENT">URGENT</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Description *
            </label>
            <textarea
              required
              rows={4}
              minLength={15}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Provide environment details, steps, or questions for our engineering support desk..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs resize-none focus:border-blue-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{submitting ? 'Submitting...' : 'Submit Support Request'}</span>
          </button>
        </form>

        {/* Ticket History & Threads */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0A1628]">
              Your Support Tickets ({tickets.length})
            </h2>
            <button
              type="button"
              onClick={loadTickets}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:border-blue-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="rounded-2xl bg-white border border-slate-200 py-14 text-center text-xs font-mono text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
              Loading support requests...
            </div>
          ) : tickets.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
              <MessageCircle className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="text-sm font-semibold text-[#0A1628]">No Support Requests Yet</div>
              <p className="text-xs text-slate-500">
                Use the form to open a request with our Pune engineering team.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-[#0A1628]">{ticket.subject}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {ticket.category.replace(/_/g, ' ')}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            PRIORITY_STYLE[ticket.priority] || 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {ticket.priority}
                        </span>
                        <span className="text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(ticket.createdAt).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                        STATUS_STYLE[ticket.status] || 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {ticket.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {ticket.description}
                  </p>

                  {ticket.replies.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      {ticket.replies.map((rep) => (
                        <div
                          key={rep.id}
                          className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                            rep.authorRole === 'ADMIN'
                              ? 'bg-blue-50/70 border-blue-200'
                              : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span className="font-bold text-[#0A1628]">
                              {rep.authorName} ({rep.authorRole})
                            </span>
                            <span className="text-slate-400">
                              {new Date(rep.createdAt).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                          <p className="text-slate-700 whitespace-pre-line">{rep.message}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {ticket.status !== 'CLOSED' && (
                    <div className="flex gap-2 pt-2">
                      <input
                        type="text"
                        value={replyText[ticket.id] || ''}
                        onChange={(e) =>
                          setReplyText((prev) => ({ ...prev, [ticket.id]: e.target.value }))
                        }
                        placeholder="Write a follow-up reply..."
                        className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={replyingId === ticket.id}
                        onClick={() => handleReply(ticket.id)}
                        className="px-4 py-2 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
                      >
                        Reply
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
