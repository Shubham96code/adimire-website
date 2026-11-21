'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Search,
  Filter,
  CheckCircle2,
  Trash2,
  Send,
  Loader2,
  ChevronDown,
  ChevronUp,
  Building,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { formatDate, formatRelativeTime } from '@/lib/utils';

interface LeadActivity {
  id: string;
  action: string;
  notes: string | null;
  performedBy: string;
  createdAt: string;
}

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: string;
  assignedTo: string | null;
  notes: string | null;
  activities: LeadActivity[];
  createdAt: string;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);
  const [newNote, setNewNote] = useState<{ [leadId: string]: string }>({});
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const statusOptions = ['ALL', 'NEW', 'CONTACTED', 'IN_DISCUSSION', 'PROPOSAL_SENT', 'WON', 'CLOSED'];

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/leads?status=${statusFilter}&search=${encodeURIComponent(searchTerm)}`);
      const data = await res.json();
      if (res.ok) {
        setLeads(data.leads || []);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads();
  };

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    setUpdatingId(leadId);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleAddNote = async (leadId: string) => {
    const noteText = newNote[leadId];
    if (!noteText?.trim()) return;

    setUpdatingId(leadId);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newActivityNote: noteText }),
      });

      if (res.ok) {
        setNewNote({ ...newNote, [leadId]: '' });
        fetchLeads();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this customer lead?')) return;
    try {
      const res = await fetch(`/api/leads/${leadId}`, { method: 'DELETE' });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'CONTACTED':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'IN_DISCUSSION':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'PROPOSAL_SENT':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'WON':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'CLOSED':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Lead Management Console</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Track inquiries, update sales pipeline stages, and assign account engineers.
          </p>
        </div>

        <button
          onClick={fetchLeads}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold glass-button text-text-primary"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Leads</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel-heavy rounded-3xl p-4 border border-white shadow-glass-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0">
          {statusOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setStatusFilter(opt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors shrink-0 ${
                statusFilter === opt
                  ? 'bg-gradient-orange text-white shadow-glow-orange font-semibold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white'
              }`}
            >
              {opt.replace('_', ' ')}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="relative min-w-[260px]">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search prospect or company..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-accent-orange shadow-sm"
          />
        </form>
      </div>

      {/* Leads List */}
      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Querying database for leads...</span>
        </div>
      ) : leads.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white shadow-sm">
          <MessageSquare className="w-10 h-10 text-text-secondary mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-bold text-text-primary mb-1">No leads found</h3>
          <p className="text-xs text-text-secondary">Try adjusting your status filter or search query.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => {
            const isExpanded = expandedLeadId === lead.id;

            return (
              <div
                key={lead.id}
                className="glass-panel-heavy rounded-3xl border border-white overflow-hidden shadow-glass-sm transition-all"
              >
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-bold text-text-primary text-base">{lead.fullName}</span>
                      {lead.company && (
                        <span className="text-xs text-accent-orange font-mono font-medium flex items-center gap-1">
                          <Building className="w-3 h-3" /> {lead.company}
                        </span>
                      )}
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${getStatusBadge(lead.status)}`}>
                        {lead.status.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-accent-orange" /> {lead.email}
                      </span>
                      {lead.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" /> {lead.phone}
                        </span>
                      )}
                      <span className="text-text-primary">Service: {lead.service}</span>
                      {lead.budget && (
                        <span className="text-accent-orange font-medium">Budget: {lead.budget}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <select
                      value={lead.status}
                      disabled={updatingId === lead.id}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-mono text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                    >
                      {statusOptions.filter((s) => s !== 'ALL').map((st) => (
                        <option key={st} value={st}>
                          {st.replace('_', ' ')}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => setExpandedLeadId(isExpanded ? null : lead.id)}
                      className="p-2 rounded-xl glass-button text-text-secondary hover:text-text-primary"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete Lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="p-6 bg-slate-50/70 border-t border-slate-100 space-y-6">
                    <div>
                      <div className="text-[11px] font-mono uppercase text-accent-orange font-semibold mb-2">
                        Project Overview Brief:
                      </div>
                      <p className="text-sm text-text-primary leading-relaxed bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm whitespace-pre-wrap">
                        {lead.message}
                      </p>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono uppercase text-text-primary font-semibold mb-2">
                        Record Follow-up Interaction:
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newNote[lead.id] || ''}
                          onChange={(e) => setNewNote({ ...newNote, [lead.id]: e.target.value })}
                          placeholder="e.g. Conducted discovery call. Client requested customized demo by Friday..."
                          className="flex-1 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-text-primary focus:outline-none focus:border-accent-orange shadow-sm"
                        />
                        <button
                          onClick={() => handleAddNote(lead.id)}
                          disabled={updatingId === lead.id}
                          className="px-4 py-2 rounded-xl bg-gradient-orange text-white text-xs font-semibold flex items-center gap-1.5 shadow-glow-orange hover:opacity-95 transition-all"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Log Note</span>
                        </button>
                      </div>
                    </div>

                    {lead.activities && lead.activities.length > 0 && (
                      <div>
                        <div className="text-[11px] font-mono uppercase text-text-secondary font-semibold mb-2">
                          Activity Audit Timeline:
                        </div>
                        <div className="space-y-2">
                          {lead.activities.map((act) => (
                            <div
                              key={act.id}
                              className="p-3 rounded-2xl bg-white border border-slate-100 text-xs flex items-center justify-between shadow-sm"
                            >
                              <div className="space-y-0.5">
                                <span className="font-semibold text-text-primary">{act.action}</span>
                                {act.notes && (
                                  <div className="text-text-secondary text-[11px]">{act.notes}</div>
                                )}
                              </div>
                              <div className="text-right font-mono text-[10px] text-text-secondary shrink-0 ml-4">
                                <div>{act.performedBy}</div>
                                <div>{formatRelativeTime(act.createdAt)}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
