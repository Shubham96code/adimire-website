'use client';

import React, { useState, useEffect } from 'react';
import { apiFetch } from '@/lib/api';
import { Save, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function SettingsManagerClient() {
  const [settings, setSettings] = useState<Record<string, string>>({
    site_title: '',
    site_tagline: '',
    contact_email: '',
    contact_phone: '',
    office_address: '',
    website_url: '',
    meta_description: '',
    announcement_banner: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    apiFetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings((prev) => ({ ...prev, ...data.settings }));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await apiFetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings.');
      setFeedback({ type: 'success', text: 'Global site settings saved to database.' });
    } catch (err: unknown) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Unable to save settings.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-5 border-b border-slate-200">
        <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
          ADMIN System Configuration
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
          Global Site Settings
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Authoritative Adimire Ent contact coordinates, metadata, and site-wide announcement strings.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading site configurations...
        </div>
      ) : (
        <form onSubmit={handleSave} className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Site Title</label>
              <input
                type="text"
                value={settings.site_title || ''}
                onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Site Tagline</label>
              <input
                type="text"
                value={settings.site_tagline || ''}
                onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Contact Email</label>
              <input
                type="email"
                value={settings.contact_email || ''}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Contact Phone</label>
              <input
                type="text"
                value={settings.contact_phone || ''}
                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Official Website URL</label>
              <input
                type="text"
                value={settings.website_url || ''}
                onChange={(e) => setSettings({ ...settings, website_url: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Office Address</label>
              <input
                type="text"
                value={settings.office_address || ''}
                onChange={(e) => setSettings({ ...settings, office_address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">SEO Meta Description</label>
            <textarea
              rows={2}
              value={settings.meta_description || ''}
              onChange={(e) => setSettings({ ...settings, meta_description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0A1628] uppercase mb-1.5">Announcement Banner</label>
            <input
              type="text"
              value={settings.announcement_banner || ''}
              onChange={(e) => setSettings({ ...settings, announcement_banner: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white font-semibold transition-all disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Saving...' : 'Save Settings'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
