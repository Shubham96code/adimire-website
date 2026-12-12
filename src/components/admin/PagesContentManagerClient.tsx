import React, { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { useSiteConfig } from '@/lib/site-config';
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
} from 'lucide-react';
import { Link } from '@/lib/navigation';

const DEFAULT_PAGE_FIELDS: Record<string, string> = {
  home_badge: 'Adimire Ent • Narhe, Pune',
  home_headline_prefix: 'Transforming Ideas Into',
  home_headline_highlight: 'Intelligent',
  home_headline_suffix: 'Digital Solutions.',
  home_subheadline:
    'We architect modern web platforms, mobile applications, grounded AI workflows, and resilient cloud software built for clarity and full ownership.',
  home_primary_cta: 'Start a Project',
  home_secondary_cta: 'Explore 8 Services',
  home_cta_title_prefix: 'Ready to build a clean,',
  home_cta_title_highlight: 'scalable',
  home_cta_title_suffix: 'software platform?',
  home_cta_subtitle:
    'Share your requirements with our Pune engineering team or register a Client Account to track project inquiries and delivery milestones directly.',
  about_badge: 'About Adimire Ent',
  about_headline_prefix: 'Engineering Digital Platforms Built for',
  about_headline_highlight: 'Clarity',
  about_headline_suffix: '& Ownership.',
  about_intro:
    'Adimire Ent operates from Narhe, Pune to design and engineer web applications, mobile platforms, cloud architectures, interactive 3D experiences, and internal business systems. We focus on clean engineering fundamentals and software that organizations own completely.',
  about_mission_title: 'Practical Engineering Mission',
  about_mission_body:
    'We build reliable software across real estate, agriculture, healthcare administration, retail commerce, education, and finance—prioritizing real usability and clear data modeling over hype.',
  about_craft_title: 'Design & Interface Discipline',
  about_craft_body:
    'Enterprise software should feel calm and immediate. Guided by high whitespace and refined typography, we simplify complex daily workflows cleanly.',
};

export default function PagesContentManagerClient() {
  const { refreshSettings } = useSiteConfig();
  const [form, setForm] = useState<Record<string, string>>(DEFAULT_PAGE_FIELDS);
  const [activeTab, setActiveTab] = useState<'home' | 'about'>('home');
  const [showPreview, setShowPreview] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    apiFetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.settings) {
          setForm((prev) => {
            const next = { ...prev };
            for (const key of Object.keys(DEFAULT_PAGE_FIELDS)) {
              if (data.settings[key]) {
                next[key] = data.settings[key];
              }
            }
            return next;
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await apiFetch('/api/settings/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to publish page copy.');
      await refreshSettings();
      setFeedback({ type: 'success', text: 'Published changes are now live on the public website.' });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save page content.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Pages Content Editor
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Homepage &amp; About Us Content
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Edit headlines, descriptions, and CTAs reflected on `/` and `/about`.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0A1628] hover:border-blue-300"
          >
            {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showPreview ? 'Hide Preview' : 'Preview Before Publishing'}</span>
          </button>
          <Link
            href={activeTab === 'home' ? '/' : '/about'}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-100"
          >
            <span>Open Live Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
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

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'home'
              ? 'bg-[#0A1628] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0A1628]'
          }`}
        >
          Homepage (`/`)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'about'
              ? 'bg-[#0A1628] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0A1628]'
          }`}
        >
          About Us (`/about`)
        </button>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
          Loading page copy...
        </div>
      ) : (
        <div className={`grid gap-6 ${showPreview ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'}`}>
          <form
            onSubmit={handlePublish}
            className={`${showPreview ? 'lg:col-span-7' : ''} rounded-2xl bg-white border border-slate-200 p-6 space-y-5 text-xs shadow-sm`}
          >
            {activeTab === 'home' ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Hero Badge</label>
                    <input
                      type="text"
                      value={form.home_badge}
                      onChange={(e) => setForm({ ...form, home_badge: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Italic Accent Word</label>
                    <input
                      type="text"
                      value={form.home_headline_highlight}
                      onChange={(e) => setForm({ ...form, home_headline_highlight: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Hero Headline Prefix</label>
                    <input
                      type="text"
                      value={form.home_headline_prefix}
                      onChange={(e) => setForm({ ...form, home_headline_prefix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Hero Headline Suffix</label>
                    <input
                      type="text"
                      value={form.home_headline_suffix}
                      onChange={(e) => setForm({ ...form, home_headline_suffix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A1628] uppercase mb-1">Hero Subheadline</label>
                  <textarea
                    rows={3}
                    value={form.home_subheadline}
                    onChange={(e) => setForm({ ...form, home_subheadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Primary Button Text</label>
                    <input
                      type="text"
                      value={form.home_primary_cta}
                      onChange={(e) => setForm({ ...form, home_primary_cta: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Secondary Button Text</label>
                    <input
                      type="text"
                      value={form.home_secondary_cta}
                      onChange={(e) => setForm({ ...form, home_secondary_cta: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <div className="font-mono uppercase text-[11px] text-blue-600 font-semibold">Final CTA Band</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={form.home_cta_title_prefix}
                      onChange={(e) => setForm({ ...form, home_cta_title_prefix: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                      placeholder="Prefix"
                    />
                    <input
                      type="text"
                      value={form.home_cta_title_highlight}
                      onChange={(e) => setForm({ ...form, home_cta_title_highlight: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                      placeholder="Accent word"
                    />
                    <input
                      type="text"
                      value={form.home_cta_title_suffix}
                      onChange={(e) => setForm({ ...form, home_cta_title_suffix: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200"
                      placeholder="Suffix"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={form.home_cta_subtitle}
                    onChange={(e) => setForm({ ...form, home_cta_subtitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">About Badge</label>
                    <input
                      type="text"
                      value={form.about_badge}
                      onChange={(e) => setForm({ ...form, about_badge: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Accent Word</label>
                    <input
                      type="text"
                      value={form.about_headline_highlight}
                      onChange={(e) => setForm({ ...form, about_headline_highlight: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Headline Prefix</label>
                    <input
                      type="text"
                      value={form.about_headline_prefix}
                      onChange={(e) => setForm({ ...form, about_headline_prefix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0A1628] uppercase mb-1">Headline Suffix</label>
                    <input
                      type="text"
                      value={form.about_headline_suffix}
                      onChange={(e) => setForm({ ...form, about_headline_suffix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#0A1628] uppercase mb-1">About Introduction</label>
                  <textarea
                    rows={3}
                    value={form.about_intro}
                    onChange={(e) => setForm({ ...form, about_intro: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                  <div className="space-y-2">
                    <label className="block font-semibold text-[#0A1628] uppercase">Mission Card Title</label>
                    <input
                      type="text"
                      value={form.about_mission_title}
                      onChange={(e) => setForm({ ...form, about_mission_title: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                    />
                    <textarea
                      rows={3}
                      value={form.about_mission_body}
                      onChange={(e) => setForm({ ...form, about_mission_body: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-semibold text-[#0A1628] uppercase">Design Discipline Title</label>
                    <input
                      type="text"
                      value={form.about_craft_title}
                      onChange={(e) => setForm({ ...form, about_craft_title: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                    />
                    <textarea
                      rows={3}
                      value={form.about_craft_body}
                      onChange={(e) => setForm({ ...form, about_craft_body: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white font-semibold shadow-sm transition-all disabled:opacity-60"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>Publish Changes</span>
              </button>
            </div>
          </form>

          {showPreview && (
            <div className="lg:col-span-5 rounded-2xl bg-[#071122] text-white border border-slate-800 p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                  Live Preview
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {activeTab === 'home' ? 'Homepage Hero & CTA' : 'About Page Hero'}
                </span>
              </div>

              {activeTab === 'home' ? (
                <div className="space-y-5">
                  <div className="rounded-2xl bg-gradient-to-br from-[#F3D9E5] via-[#E5DDF5] to-[#D6EAF8] p-5 text-[#0A1628] space-y-3">
                    <div className="inline-block px-3 py-1 rounded-full bg-white/75 text-[10px] font-mono font-semibold">
                      {form.home_badge}
                    </div>
                    <h2 className="text-xl font-light leading-snug">
                      {form.home_headline_prefix}{' '}
                      <em className="font-serif italic text-[#1E3A8A]">{form.home_headline_highlight}</em>{' '}
                      {form.home_headline_suffix}
                    </h2>
                    <p className="text-xs text-[#1E293B] leading-relaxed">{form.home_subheadline}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-3.5 py-1.5 rounded-full bg-white text-[11px] font-semibold">
                        {form.home_primary_cta}
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full bg-white/50 border border-[#0A1628]/25 text-[11px] font-semibold">
                        {form.home_secondary_cta}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center space-y-2">
                    <h3 className="text-lg font-light">
                      {form.home_cta_title_prefix}{' '}
                      <em className="font-serif italic text-cyan-300">{form.home_cta_title_highlight}</em>{' '}
                      {form.home_cta_title_suffix}
                    </h3>
                    <p className="text-xs text-slate-300">{form.home_cta_subtitle}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-[10px] font-mono">
                    {form.about_badge}
                  </span>
                  <h2 className="text-xl font-light leading-snug">
                    {form.about_headline_prefix}{' '}
                    <em className="font-serif italic text-cyan-300">{form.about_headline_highlight}</em>{' '}
                    {form.about_headline_suffix}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">{form.about_intro}</p>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs font-semibold">{form.about_mission_title}</div>
                    <p className="text-[11px] text-slate-300">{form.about_mission_body}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs font-semibold">{form.about_craft_title}</div>
                    <p className="text-[11px] text-slate-300">{form.about_craft_body}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
