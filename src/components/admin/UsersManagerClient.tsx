'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  Shield,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  RefreshCw,
  FolderPlus,
} from 'lucide-react';

interface UserRow {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'CLIENT';
  company: string | null;
  phone: string | null;
  jobTitle: string | null;
  emailVerified: boolean;
  isActive: boolean;
  createdAt: string;
  _count: { inquiries: number; projectUpdates: number };
}

interface ProjectUpdateRow {
  id: string;
  userId: string;
  projectName: string;
  status: string;
  milestone: string;
  summary: string;
  updatedBy: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string; company: string | null };
}

export default function UsersManagerClient({ currentAdminId }: { currentAdminId: string }) {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [updates, setUpdates] = useState<ProjectUpdateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [milestoneForm, setMilestoneForm] = useState({
    userId: '',
    projectName: '',
    status: 'IN_PROGRESS',
    milestone: '',
    summary: '',
  });
  const [submittingUpdate, setSubmittingUpdate] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [usersRes, updatesRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/project-updates'),
      ]);
      const usersData = await usersRes.json();
      const updatesData = await updatesRes.json();

      if (usersRes.ok) {
        const list: UserRow[] = usersData.users || [];
        setUsers(list);
        const firstClient = list.find((u) => u.role === 'CLIENT') || list[0];
        if (firstClient) {
          setMilestoneForm((prev) => (prev.userId ? prev : { ...prev, userId: firstClient.id }));
        }
      }
      if (updatesRes.ok) {
        setUpdates(updatesData.updates || []);
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to load directory data.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUserPatch = async (
    id: string,
    patch: { role?: 'ADMIN' | 'EDITOR' | 'CLIENT'; isActive?: boolean }
  ) => {
    setUpdatingId(id);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update user.');

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...data.user } : u))
      );
      setMessage({ type: 'success', text: `Updated permissions for ${data.user.email}.` });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to update user.',
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteUser = async (id: string, email: string) => {
    if (!confirm(`Delete account ${email}? This removes associated portal data.`)) return;
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete user.');

      setUsers((prev) => prev.filter((u) => u.id !== id));
      setMessage({ type: 'success', text: `Deleted user ${email}.` });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    }
  };

  const handlePublishUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingUpdate(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/project-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(milestoneForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to publish milestone.');

      setMilestoneForm((prev) => ({
        ...prev,
        projectName: '',
        milestone: '',
        summary: '',
      }));
      setMessage({ type: 'success', text: 'Project milestone published to client dashboard.' });
      await loadData();
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to publish milestone.',
      });
    } finally {
      setSubmittingUpdate(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            ADMIN RBAC Control
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Users, Roles & Client Milestones
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Server-enforced role assignments (`ADMIN`, `EDITOR`, `CLIENT`) and client portal progress updates.
          </p>
        </div>

        <button
          type="button"
          onClick={loadData}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628] transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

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

      {/* User Directory Table */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">
              User Accounts ({users.length})
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Self role edits blocked server-side
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-500 text-xs font-mono">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
            Loading users...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Company / Contact</th>
                  <th className="py-3 px-4">Activity</th>
                  <th className="py-3 px-4">Role (RBAC)</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {users.map((u) => {
                  const isSelf = u.id === currentAdminId;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#0A1628] flex items-center gap-1.5">
                          <span>{u.name}</span>
                          {isSelf && (
                            <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-mono">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-slate-500 font-mono text-[11px]">{u.email}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <div>{u.company || '—'}</div>
                        <div className="text-[11px] text-slate-400">{u.phone || ''}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                        <div>{u._count.inquiries} inquiries</div>
                        <div>{u._count.projectUpdates} milestones</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="inline-flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5 text-blue-600" />
                          <select
                            disabled={isSelf || updatingId === u.id}
                            value={u.role}
                            onChange={(e) =>
                              handleUserPatch(u.id, {
                                role: e.target.value as 'ADMIN' | 'EDITOR' | 'CLIENT',
                              })
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-[#0A1628] disabled:opacity-60"
                          >
                            <option value="CLIENT">CLIENT</option>
                            <option value="EDITOR">EDITOR</option>
                            <option value="ADMIN">ADMIN</option>
                          </select>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          disabled={isSelf || updatingId === u.id}
                          onClick={() => handleUserPatch(u.id, { isActive: !u.isActive })}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border transition-colors disabled:opacity-60 ${
                            u.isActive
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {u.isActive ? 'ACTIVE' : 'SUSPENDED'}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          disabled={isSelf || updatingId === u.id}
                          onClick={() => handleDeleteUser(u.id, u.email)}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 disabled:opacity-30 transition-colors"
                          title={isSelf ? 'Cannot delete current session account' : 'Delete user'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Publish Client Project Milestone Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handlePublishUpdate}
          className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2 mb-1">
            <FolderPlus className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">Publish Client Project Update</h2>
          </div>
          <p className="text-xs text-slate-500">
            Creates a live `ProjectUpdate` entry visible inside that user&apos;s `/dashboard`.
          </p>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Target User *
            </label>
            <select
              required
              value={milestoneForm.userId}
              onChange={(e) => setMilestoneForm({ ...milestoneForm, userId: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email} — {u.role})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={milestoneForm.projectName}
              onChange={(e) => setMilestoneForm({ ...milestoneForm, projectName: e.target.value })}
              placeholder="e.g. Client Portal Phase 1"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Status
              </label>
              <select
                value={milestoneForm.status}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, status: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              >
                <option value="DISCOVERY">DISCOVERY</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="REVIEW">REVIEW</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="ON_HOLD">ON_HOLD</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Milestone Title *
              </label>
              <input
                type="text"
                required
                value={milestoneForm.milestone}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, milestone: e.target.value })}
                placeholder="e.g. Architecture Sign-Off"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Summary Notes *
            </label>
            <textarea
              required
              rows={3}
              value={milestoneForm.summary}
              onChange={(e) => setMilestoneForm({ ...milestoneForm, summary: e.target.value })}
              placeholder="Concise summary of deliverables completed or next sprint review actions..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submittingUpdate}
            className="w-full py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
          >
            {submittingUpdate ? 'Publishing...' : 'Publish Update to Dashboard'}
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#0A1628]">
            Recent Client Milestone Updates ({updates.length})
          </h2>

          {updates.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No project updates recorded yet.
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {updates.map((up) => (
                <div
                  key={up.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-[#0A1628]">{up.projectName}</div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {up.status}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-blue-700">{up.milestone}</div>
                  <p className="text-xs text-slate-600">{up.summary}</p>
                  <div className="text-[11px] font-mono text-slate-400">
                    For: {up.user.email} • {new Date(up.createdAt).toLocaleDateString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
