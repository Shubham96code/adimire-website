'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Save, CheckCircle2, Loader2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<{ [key: string]: string }>({
    site_title: '',
    site_tagline: '',
    contact_email: '',
    contact_phone: '',
    office_address: '',
    meta_description: '',
    announcement_banner: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">System & SEO Configuration</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Global site metadata, contact routing, and announcement banner controls.
          </p>
        </div>

        {success && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs font-mono font-medium shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Settings synchronized to database</span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Loading site configurations...</span>
        </div>
      ) : (
        <form onSubmit={handleSave} className="glass-panel-heavy rounded-3xl p-6 sm:p-10 border border-white space-y-6 shadow-glass-md">
          <div className="space-y-4">
            <h3 className="text-sm font-mono uppercase text-accent-orange font-bold tracking-wider">
              Brand & Global Positioning
            </h3>

            <div>
              <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                Global Platform Title
              </label>
              <input
                type="text"
                value={settings.site_title || ''}
                onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                Corporate Tagline
              </label>
              <input
                type="text"
                value={settings.site_tagline || ''}
                onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                Meta Description (Search Engines & OpenGraph)
              </label>
              <textarea
                rows={3}
                value={settings.meta_description || ''}
                onChange={(e) => setSettings({ ...settings, meta_description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange resize-none shadow-sm"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h3 className="text-sm font-mono uppercase text-text-primary font-bold tracking-wider">
              Direct Contact & Headquarters
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                  Public Contact Email
                </label>
                <input
                  type="email"
                  value={settings.contact_email || ''}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="text"
                  value={settings.contact_phone || ''}
                  onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                Physical Office Address
              </label>
              <input
                type="text"
                value={settings.office_address || ''}
                onChange={(e) => setSettings({ ...settings, office_address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-primary uppercase mb-1">
                Live Announcement Banner Text
              </label>
              <input
                type="text"
                value={settings.announcement_banner || ''}
                onChange={(e) => setSettings({ ...settings, announcement_banner: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-text-primary text-xs font-mono focus:outline-none focus:border-accent-orange shadow-sm"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-gradient-orange hover:opacity-95 text-white font-semibold text-xs font-mono flex items-center gap-2 shadow-glow-orange transition-all disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Committing Changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Update Global Settings</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
