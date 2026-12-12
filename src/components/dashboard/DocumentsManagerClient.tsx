'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, apiUrl } from '@/lib/api';
import {
  FolderOpen,
  Upload,
  Download,
  Trash2,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

interface ClientDocRow {
  id: string;
  projectName: string;
  title: string;
  category: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  uploadedBy: string;
  uploadedByRole: string;
  notes: string | null;
  createdAt: string;
}

const CATEGORIES = ['ALL', 'PROPOSAL', 'CONTRACT', 'ARCHITECTURE', 'INVOICE', 'DELIVERABLE', 'OTHER'];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DocumentsManagerClient() {
  const [documents, setDocuments] = useState<ClientDocRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [form, setForm] = useState({
    projectName: '',
    title: '',
    category: 'DELIVERABLE',
    notes: '',
  });
  const [file, setFile] = useState<File | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/dashboard/documents');
      const data = await res.json();
      if (res.ok) {
        setDocuments(data.documents || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!file) {
      setMessage({ type: 'error', text: 'Please select a document file (.pdf, .doc, .docx, .png, .jpg, .txt).' });
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('projectName', form.projectName.trim());
      fd.append('title', form.title.trim());
      fd.append('category', form.category);
      fd.append('notes', form.notes.trim());
      fd.append('file', file);

      const res = await apiFetch('/api/dashboard/documents', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed.');

      setForm({ projectName: '', title: '', category: 'DELIVERABLE', notes: '' });
      setFile(null);
      setMessage({ type: 'success', text: `Uploaded "${data.document.title}" securely.` });
      await loadDocuments();
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to upload file.',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}" from your documents vault?`)) return;
    setMessage(null);
    try {
      const res = await apiFetch(`/api/dashboard/documents/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed.');
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      setMessage({ type: 'success', text: 'Document removed.' });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to delete document.',
      });
    }
  };

  const visibleDocs =
    filterCategory === 'ALL'
      ? documents
      : documents.filter((d) => d.category === filterCategory);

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
        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-blue-600" />
            <h2 className="text-base font-bold text-[#0A1628]">Upload Reference Document</h2>
          </div>
          <p className="text-xs text-slate-500">
            Share project briefs, wireframes, or contracts securely with the Adimire team (Max 10 MB).
          </p>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={form.projectName}
              onChange={(e) => setForm({ ...form, projectName: e.target.value })}
              placeholder="e.g. Web Platform Redesign"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Document Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Scope Brief v1"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600 focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== 'ALL').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              File (.pdf, .doc, .docx, .png, .jpg, .txt) *
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold hover:file:bg-blue-100"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-slate-600 mb-1">
              Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Any version note or context for engineering review..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs resize-none focus:border-blue-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>{uploading ? 'Uploading...' : 'Upload Document'}</span>
          </button>
        </form>

        {/* Document List */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-blue-600" />
              <h2 className="text-base font-bold text-[#0A1628]">
                Shared Files ({visibleDocs.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={loadDocuments}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:border-blue-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${
                  filterCategory === cat
                    ? 'bg-[#0A1628] text-white border-[#0A1628]'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs font-mono text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
              Loading documents...
            </div>
          ) : visibleDocs.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-10 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-300 mx-auto" />
              <div className="text-sm font-semibold text-[#0A1628]">No Documents Found</div>
              <p className="text-xs text-slate-500">
                Upload a brief or wait for deliverables published by your Adimire project lead.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-[#0A1628] truncate">
                        {doc.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {doc.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white border border-slate-200 text-slate-500">
                        {doc.uploadedByRole}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600">
                      {doc.projectName} • {doc.fileName} ({formatBytes(doc.fileSize)})
                    </div>
                    {doc.notes && (
                      <p className="text-xs text-slate-500 line-clamp-2">{doc.notes}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={apiUrl(`/api/dashboard/documents/${doc.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-blue-700"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                    {doc.uploadedByRole === 'CLIENT' && (
                      <button
                        type="button"
                        onClick={() => handleDelete(doc.id, doc.title)}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                        title="Delete uploaded file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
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
