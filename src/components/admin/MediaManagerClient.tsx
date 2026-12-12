import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, apiUrl } from '@/lib/api';
import ConfirmDialog from './ConfirmDialog';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Search,
} from 'lucide-react';

interface MediaRow {
  id: string;
  title: string;
  altText: string;
  category: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  url: string;
  uploadedBy: string;
  createdAt: string;
}

const CATEGORIES = ['ALL', 'GENERAL', 'HERO', 'PORTFOLIO', 'BLOG', 'TEAM', 'BRAND'] as const;

export default function MediaManagerClient({ userRole }: { userRole: 'ADMIN' | 'EDITOR' }) {
  const [media, setMedia] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState('GENERAL');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter !== 'ALL') params.set('category', categoryFilter);
      if (search.trim()) params.set('search', search.trim());
      const res = await apiFetch(`/api/media?${params.toString()}`);
      const json = await res.json();
      if (res.ok) setMedia(json.media || []);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, search]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setFeedback({ type: 'error', text: 'Select a PNG, JPG, WEBP, GIF, or AVIF image file.' });
      return;
    }
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('title', title.trim() || file.name);
      fd.append('altText', altText.trim() || title.trim() || file.name);
      fd.append('category', category);
      fd.append('file', file);

      const res = await apiFetch('/api/media', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed.');

      setTitle('');
      setAltText('');
      setFile(null);
      setFeedback({ type: 'success', text: 'Image uploaded and stored in MongoDB.' });
      await loadMedia();
    } catch (err: unknown) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Unable to upload image.' });
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (item: MediaRow) => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure in unsupported contexts
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await apiFetch(`/api/media/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Failed to delete media.' });
      } else {
        setFeedback({ type: 'success', text: 'Media asset removed.' });
        await loadMedia();
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
          Assets &amp; Image Storage
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
          Media Library
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Upload validated PNG, JPG, WEBP, GIF, or AVIF images stored durably in MongoDB for blogs, portfolio entries, and SEO cards.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <form
        onSubmit={handleUpload}
        className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4 text-xs"
      >
        <div className="text-sm font-bold text-[#0A1628] flex items-center gap-2">
          <Upload className="w-4 h-4 text-blue-600" />
          <span>Upload New Image Asset (Max 3 MB)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cloud Diagram"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1">Alt Text</label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Accessible image description"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold text-[#0A1628]"
            >
              {CATEGORIES.filter((c) => c !== 'ALL').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1">Image File *</label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.gif,.avif,image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:font-semibold"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white font-semibold transition-all disabled:opacity-60"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>Upload Image</span>
          </button>
        </div>
      </form>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search uploaded assets..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:border-blue-600 focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628]"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === 'ALL' ? 'All Categories' : c}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading media library...
        </div>
      ) : media.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-2 text-xs text-slate-500">
          <ImageIcon className="w-7 h-7 mx-auto text-slate-300" />
          <div className="font-semibold text-[#0A1628]">No Uploaded Media Assets Yet</div>
          <p>Static assets live in `/images/*.webp`; upload new images above to obtain copyable URLs.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={apiUrl(m.url)}
                    alt={m.altText || m.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0A1628] truncate">{m.title}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-mono font-semibold shrink-0">
                      {m.category}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">{m.fileName}</div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {Math.max(1, Math.ceil(m.fileSize / 1024))} KB • {m.mimeType}
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(m)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 hover:underline"
                >
                  {copiedId === m.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === m.id ? 'Copied URL' : 'Copy Path'}</span>
                </button>
                {userRole === 'ADMIN' && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(m)}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50"
                    aria-label="Delete image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Delete "${deleteTarget?.title || 'this asset'}" permanently from MongoDB storage? Any content referencing ${deleteTarget?.url} will stop displaying it.`}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
