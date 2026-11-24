'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Loader2, CheckCircle2, AlertCircle, Shield } from 'lucide-react';

interface ProfileData {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'CLIENT';
  phone: string | null;
  company: string | null;
  jobTitle: string | null;
  bio: string | null;
  emailVerified: boolean;
}

export default function ProfileFormClient({ initialProfile }: { initialProfile: ProfileData }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: initialProfile.name || '',
    phone: initialProfile.phone || '',
    company: initialProfile.company || '',
    jobTitle: initialProfile.jobTitle || '',
    bio: initialProfile.bio || '',
  });
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/dashboard/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update profile.');
      }

      setSuccessMsg('Your profile changes have been saved to the database.');
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Account Identity & RBAC Role
          </div>
          <div className="text-sm font-semibold text-[#0A1628] mt-1">{initialProfile.email}</div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-semibold text-blue-700">
            <Shield className="w-3.5 h-3.5" />
            Role: {initialProfile.role}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
              initialProfile.emailVerified
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            {initialProfile.emailVerified ? 'Verified Email' : 'Verification Pending'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0A1628] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0A1628] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Your organization"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0A1628] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-2">
            Job Title / Designation
          </label>
          <input
            type="text"
            value={formData.jobTitle}
            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
            placeholder="e.g. Engineering Lead"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0A1628] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-2">
          Project Context / Notes
        </label>
        <textarea
          rows={4}
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          placeholder="Optional background on your domain, preferred communication hours, or architecture priorities..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-[#0A1628] focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-slate-500">
          Role assignments are read-only and controlled strictly on the server by an Administrator.
        </p>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-sm font-semibold transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save Profile'}</span>
        </button>
      </div>
    </form>
  );
}
