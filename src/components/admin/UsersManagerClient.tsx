'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, apiUrl } from '@/lib/api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import {
  Users,
  Shield,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  RefreshCw,
  FolderPlus,
  FolderOpen,
  Upload,
  Download,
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
  progress: number;
  updatedBy: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string; company: string | null };
}

interface AdminDocumentRow {
  id: string;
  userId: string;
  projectName: string;
  title: string;
  category: string;
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  uploadedByRole: string;
  createdAt: string;
  user: { id: string; name: string; email: string; company: string | null };
}

const DOC_CATEGORIES = ['PROPOSAL', 'CONTRACT', 'ARCHITECTURE', 'INVOICE', 'DELIVERABLE', 'OTHER'];

export default function UsersManagerClient({ currentAdminId }: { currentAdminId: string }) {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [updates, setUpdates] = useState<ProjectUpdateRow[]>([]);
  const [documents, setDocuments] = useState<AdminDocumentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<
    | { kind: 'user'; id: string; label: string }
    | { kind: 'update'; id: string; label: string }
    | { kind: 'doc'; id: string; label: string }
    | null
  >(null);
  const [deleting, setDeleting] = useState(false);

  const [milestoneForm, setMilestoneForm] = useState({
    userId: '',
    projectName: '',
    status: 'IN_PROGRESS',
    milestone: '',
    summary: '',
    progress: 50,
  });
  const [submittingUpdate, setSubmittingUpdate] = useState(false);

  const [docForm, setDocForm] = useState({
    userId: '',
    projectName: '',
    title: '',
    category: 'DELIVERABLE',
    notes: '',
  });
  const [docFile, setDocFile] = useState<File | null>(null);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [usersRes, updatesRes, docsRes] = await Promise.all([
        apiFetch('/api/admin/users'),
        apiFetch('/api/admin/project-updates'),
        apiFetch('/api/dashboard/documents'),
      ]);
      const usersData = await usersRes.json();
      const updatesData = await updatesRes.json();
      const docsData = await docsRes.json();

      if (usersRes.ok) {
        const list: UserRow[] = usersData.users || [];
        setUsers(list);
        const firstClient = list.find((u) => u.role === 'CLIENT') || list[0];
        if (firstClient) {
          setMilestoneForm((prev) => (prev.userId ? prev : { ...prev, userId: firstClient.id }));
          setDocForm((prev) => (prev.userId ? prev : { ...prev, userId: firstClient.id }));
        }
      }
      if (updatesRes.ok) {
        setUpdates(updatesData.updates || []);
      }
      if (docsRes.ok) {
        setDocuments(docsData.documents || []);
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
      const res = await apiFetch(`/api/admin/users/${id}`, {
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

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setMessage(null);
    try {
      if (deleteTarget.kind === 'user') {
        const res = await apiFetch(`/api/admin/users/${deleteTarget.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to delete user.');
        setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        setMessage({ type: 'success', text: `Deleted user ${deleteTarget.label}.` });
      } else if (deleteTarget.kind === 'update') {
        const res = await apiFetch(`/api/admin/project-updates/${deleteTarget.id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to remove milestone.');
        setUpdates((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        setMessage({ type: 'success', text: 'Milestone removed.' });
      } else {
        const res = await apiFetch(`/api/dashboard/documents/${deleteTarget.id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete document.');
        setDocuments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
        setMessage({ type: 'success', text: 'Document deleted.' });
      }
      setDeleteTarget(null);
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const handlePublishUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingUpdate(true);
    setMessage(null);
    try {
      const res = await apiFetch('/api/admin/project-updates', {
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
        progress: 50,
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

  const handlePatchUpdate = async (
    id: string,
    patch: { status?: string; progress?: number }
  ) => {
    setMessage(null);
    try {
      const res = await apiFetch(`/api/admin/project-updates/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');

      setUpdates((prev) => prev.map((up) => (up.id === id ? data.update : up)));
      setMessage({ type: 'success', text: 'Milestone updated.' });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update milestone.',
      });
    }
  };

  const handleUploadDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!docFile) {
      setMessage({ type: 'error', text: 'Select a document file to publish to the client vault.' });
      return;
    }

    setUploadingDoc(true);
    try {
      const fd = new FormData();
      fd.append('userId', docForm.userId);
      fd.append('projectName', docForm.projectName.trim());
      fd.append('title', docForm.title.trim());
      fd.append('category', docForm.category);
      fd.append('notes', docForm.notes.trim());
      fd.append('file', docFile);

      const res = await apiFetch('/api/dashboard/documents', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Document upload failed.');

      setDocForm((prev) => ({
        ...prev,
        projectName: '',
        title: '',
        notes: '',
      }));
      setDocFile(null);
      setMessage({ type: 'success', text: `Document "${data.document.title}" published to client portal.` });
      await loadData();
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to upload document.',
      });
    } finally {
      setUploadingDoc(false);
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
            Users, Roles, Milestones &amp; Documents
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Server-enforced role assignments (`ADMIN`, `EDITOR`, `CLIENT`), client project progress, and shared files.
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
                          onClick={() => setDeleteTarget({ kind: 'user', id: u.id, label: u.email })}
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
            Creates a live milestone with progress tracking visible inside `/dashboard/projects`.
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
                Progress ({milestoneForm.progress}%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={milestoneForm.progress}
                onChange={(e) =>
                  setMilestoneForm({
                    ...milestoneForm,
                    progress: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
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
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {updates.map((up) => (
                <div
                  key={up.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-[#0A1628]">{up.projectName}</div>
                    <div className="flex items-center gap-2">
                      <select
                        value={up.status}
                        onChange={(e) => handlePatchUpdate(up.id, { status: e.target.value })}
                        className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-mono font-semibold text-[#0A1628]"
                      >
                        <option value="DISCOVERY">DISCOVERY</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="REVIEW">REVIEW</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="ON_HOLD">ON_HOLD</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget({ kind: 'update', id: up.id, label: up.milestone })}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                        title="Delete milestone"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-blue-700">
                    <span>{up.milestone}</span>
                    <span className="font-mono text-[#0A1628]">{up.progress}%</span>
                  </div>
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

      {/* Client Documents Vault Section */}
      <div id="documents-vault" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 scroll-mt-10">
        <form
          onSubmit={handleUploadDoc}
          className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">Publish Client Document</h2>
          </div>
          <p className="text-xs text-slate-500">
            Upload proposals, contracts, architecture PDFs, or invoices directly to a client&apos;s workspace.
          </p>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Target User *
            </label>
            <select
              required
              value={docForm.userId}
              onChange={(e) => setDocForm({ ...docForm, userId: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={docForm.projectName}
                onChange={(e) => setDocForm({ ...docForm, projectName: e.target.value })}
                placeholder="e.g. Web Platform"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Category
              </label>
              <select
                value={docForm.category}
                onChange={(e) => setDocForm({ ...docForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              >
                {DOC_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Document Title *
            </label>
            <input
              type="text"
              required
              value={docForm.title}
              onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
              placeholder="e.g. Architecture Specification PDF"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              File (.pdf, .doc, .docx, .png, .jpg, .txt) *
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt"
              onChange={(e) => setDocFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold"
            />
          </div>

          <button
            type="submit"
            disabled={uploadingDoc}
            className="w-full py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50"
          >
            {uploadingDoc ? 'Uploading...' : 'Publish Document to Client Portal'}
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">
              Shared Client Documents Vault ({documents.length})
            </h2>
          </div>

          {documents.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No shared client documents uploaded yet.
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-xs text-[#0A1628] truncate">
                        {doc.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200">
                        {doc.category}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5 truncate">
                      {doc.projectName} • Client: {doc.user.email}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {doc.fileName} ({Math.ceil(doc.fileSize / 1024)} KB) • Uploaded by {doc.uploadedByRole}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={apiUrl(`/api/dashboard/documents/${doc.id}`)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                      title="Download document"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget({ kind: 'doc', id: doc.id, label: doc.title })}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Delete document"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={
          deleteTarget?.kind === 'user'
            ? 'Delete User Account?'
            : deleteTarget?.kind === 'update'
              ? 'Remove Project Milestone?'
              : 'Delete Shared Document?'
        }
        description={
          deleteTarget?.kind === 'user'
            ? `Permanently delete account ${deleteTarget.label}? Associated client portal data will also be removed.`
            : deleteTarget?.kind === 'update'
              ? `Remove milestone "${deleteTarget?.label || ''}" from the client project timeline?`
              : `Permanently delete document "${deleteTarget?.label || ''}"?`
        }
        confirmLabel={deleteTarget?.kind === 'user' ? 'Delete User' : 'Confirm Delete'}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
