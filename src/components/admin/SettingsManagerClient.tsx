'use client';

import React, { useEffect, useState } from 'react';
import {
  Settings,
  Save,
  CheckCircle2,
  AlertCircle,
  Globe,
  Share2,
  LayoutTemplate,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useSiteConfig } from '@/lib/site-config';

type SettingsTab = 'general' | 'seo' | 'social' | 'footer';

export default function SettingsManagerClient() {
  const { refreshSettings } = useSiteConfig();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState({
    // General & Contact
    site_title: 'Adimire Ent | Software Engineering & AI Development Studio in Pune',
    site_tagline: 'Engineering Ideas Into Extraordinary Digital Experiences.',
    contact_email: 'info@adimire.in',
    contact_phone: '+91 8010703604',
    office_address: 'Pune, Maharashtra, India',
    website_url: 'https://adimire-website.vercel.app',
    announcement_banner: '',

    // SEO Metadata
    meta_description:
      'Adimire Ent is a Pune-based software engineering studio building custom websites, mobile apps, AI automation systems, SaaS platforms, and enterprise cloud infrastructure.',
    seo_keywords:
      'Adimire Ent, Pune Software Company, Custom Web Development, AI Engineering, SaaS Platforms, Mobile App Studio',
    og_title: 'Adimire Ent | Software Engineering & AI Development Studio',
    og_description:
      'Custom web engineering, mobile apps, enterprise AI integration, SaaS platforms, and cloud automation from Pune.',
    og_image: '/adimire-logo.jpg',

    // Social Media Links
    social_whatsapp: 'https://wa.me/918010703604',
    social_linkedin: '',
    social_github: '',
    social_twitter: '',
    social_instagram: '',

    // Footer Content
    footer_description:
      'Enterprise software engineering, AI automation systems, cloud architecture, and digital product studio in Pune, India.',
    footer_copyright: '© 2026 Adimire Ent. All rights reserved.',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadSettings = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) {
          setFormData((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(data.settings).filter(([, value]) => typeof value === 'string')
            ),
          }));
        }
      }
    } catch {
      // Fallback to defaults if request fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await apiFetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.error || 'Failed to update settings');
      }
      await refreshSettings();
      setFeedback({
        type: 'success',
        message: 'Website settings, SEO metadata, social links, and footer configuration published live.',
      });
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const tabs: { id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'general', label: 'General & Contact', icon: Settings },
    { id: 'seo', label: 'SEO Metadata', icon: Globe },
    { id: 'social', label: 'Social Links', icon: Share2 },
    { id: 'footer', label: 'Footer Content', icon: LayoutTemplate },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            ADMINISTRATION &bull; WEBSITE SETTINGS
          </span>
          <h1 className="text-2xl font-extrabold text-[#0A1628] mt-1">
            Site Settings, SEO & Footer CMS
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage global contact information, search engine metadata, social links, and footer branding persisted in MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-blue-600" />
            {showPreview ? 'Hide Preview' : 'Preview Before Publishing'}
          </button>
          <button
            type="button"
            onClick={loadSettings}
            disabled={loading}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 flex items-center gap-1.5"
            title="Reload saved settings"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs font-medium flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          {feedback.message}
        </div>
      )}

      {showPreview && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#0A1628] text-white border border-slate-800 shadow-lg">
          <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
              Search Engine Preview (SERP)
            </span>
            <div className="text-xs text-slate-300 truncate">{formData.website_url}</div>
            <div className="text-base font-bold text-blue-300 leading-snug">
              {formData.og_title || formData.site_title}
            </div>
            <p className="text-xs text-slate-300 line-clamp-3">
              {formData.meta_description || formData.og_description}
            </p>
          </div>
          <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
              Live Footer & Contact Preview
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {formData.footer_description}
            </p>
            <div className="text-xs text-slate-400">
              {formData.contact_email} &bull; {formData.contact_phone} &bull; {formData.office_address}
            </div>
            <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400">
              {formData.footer_copyright}
            </div>
          </div>
        </div>
      )}

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all border ${
                active
                  ? 'bg-[#0A1628] text-white border-[#0A1628] shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#0A1628]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200">
          Loading persistent settings from database...
        </div>
      ) : (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">
                <Settings className="w-4 h-4 text-blue-600" />
                General Brand & Studio Contact
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Site Title</label>
                  <input
                    type="text"
                    value={formData.site_title}
                    onChange={(e) => setFormData({ ...formData, site_title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Primary Tagline</label>
                  <input
                    type="text"
                    value={formData.site_tagline}
                    onChange={(e) => setFormData({ ...formData, site_tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Public Contact Email</label>
                  <input
                    type="email"
                    value={formData.contact_email}
                    onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">WhatsApp / Contact Number</label>
                  <input
                    type="text"
                    value={formData.contact_phone}
                    onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Office Location</label>
                  <input
                    type="text"
                    value={formData.office_address}
                    onChange={(e) => setFormData({ ...formData, office_address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Canonical Website URL</label>
                  <input
                    type="url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Optional Announcement Banner (Shown on homepage when non-empty)
                </label>
                <input
                  type="text"
                  value={formData.announcement_banner}
                  onChange={(e) => setFormData({ ...formData, announcement_banner: e.target.value })}
                  placeholder="Leave blank to keep clean hero..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">
                <Globe className="w-4 h-4 text-blue-600" />
                Search Engine & Open Graph Metadata
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Default Meta Description</label>
                <textarea
                  rows={3}
                  value={formData.meta_description}
                  onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">SEO Keywords (comma-separated)</label>
                <input
                  type="text"
                  value={formData.seo_keywords}
                  onChange={(e) => setFormData({ ...formData, seo_keywords: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Open Graph Title (og:title)</label>
                  <input
                    type="text"
                    value={formData.og_title}
                    onChange={(e) => setFormData({ ...formData, og_title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Open Graph Image Path / URL</label>
                  <input
                    type="text"
                    value={formData.og_image}
                    onChange={(e) => setFormData({ ...formData, og_image: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Open Graph Description (og:description)</label>
                <textarea
                  rows={2}
                  value={formData.og_description}
                  onChange={(e) => setFormData({ ...formData, og_description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">
                <Share2 className="w-4 h-4 text-blue-600" />
                Social Media & Direct Messaging URLs
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">WhatsApp Support URL</label>
                  <input
                    type="url"
                    value={formData.social_whatsapp}
                    onChange={(e) => setFormData({ ...formData, social_whatsapp: e.target.value })}
                    placeholder="https://wa.me/918010703604"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">LinkedIn URL</label>
                  <input
                    type="url"
                    value={formData.social_linkedin}
                    onChange={(e) => setFormData({ ...formData, social_linkedin: e.target.value })}
                    placeholder="https://linkedin.com/company/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">GitHub URL</label>
                  <input
                    type="url"
                    value={formData.social_github}
                    onChange={(e) => setFormData({ ...formData, social_github: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">X / Twitter URL</label>
                  <input
                    type="url"
                    value={formData.social_twitter}
                    onChange={(e) => setFormData({ ...formData, social_twitter: e.target.value })}
                    placeholder="https://x.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Instagram URL</label>
                  <input
                    type="url"
                    value={formData.social_instagram}
                    onChange={(e) => setFormData({ ...formData, social_instagram: e.target.value })}
                    placeholder="https://instagram.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:border-blue-600 outline-none"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Only populated social links appear in the public footer so empty placeholders are never rendered.
              </p>
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-1">
                <LayoutTemplate className="w-4 h-4 text-blue-600" />
                Footer Branding & Legal Line
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Footer Studio Summary</label>
                <textarea
                  rows={3}
                  value={formData.footer_description}
                  onChange={(e) => setFormData({ ...formData, footer_description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Footer Copyright Notice</label>
                <input
                  type="text"
                  value={formData.footer_copyright}
                  onChange={(e) => setFormData({ ...formData, footer_copyright: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold flex items-center gap-2 shadow-lg transition-all disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving to Database...' : 'Publish Settings'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
