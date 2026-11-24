'use client';

import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Upload,
  FileText,
  X,
} from 'lucide-react';

interface RoleOption {
  id: string;
  title: string;
  department: string;
  type: string;
}

interface CareerApplicationFormProps {
  careerId?: string;
  roleTitle?: string;
  availableRoles?: RoleOption[];
}

export default function CareerApplicationForm({
  careerId,
  roleTitle,
  availableRoles = [],
}: CareerApplicationFormProps) {
  const [selectedCareerId, setSelectedCareerId] = useState(
    careerId || availableRoles[0]?.id || ''
  );
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    resumeText: '',
    coverLetter: '',
    website_hp: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [savedFileName, setSavedFileName] = useState<string | null>(null);

  const selectedRoleLabel =
    roleTitle ||
    availableRoles.find((r) => r.id === selectedCareerId)?.title ||
    'Open Role';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('');
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.pdf') && !lower.endsWith('.doc') && !lower.endsWith('.docx')) {
      setErrorMessage('Only .pdf, .doc, or .docx resume files are accepted.');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Resume file size must be 5 MB or less.');
      e.target.value = '';
      return;
    }

    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedCareerId) {
      setStatus('error');
      setErrorMessage('Please select the position you are applying for.');
      return;
    }
    if (!resumeFile && !formData.resumeText.trim() && !formData.portfolioUrl.trim()) {
      setStatus('error');
      setErrorMessage(
        'Please upload a resume file (.pdf/.doc/.docx), paste a resume link, or provide your portfolio URL.'
      );
      return;
    }

    setStatus('submitting');
    try {
      const payload = new FormData();
      payload.append('careerId', selectedCareerId);
      payload.append('fullName', formData.fullName.trim());
      payload.append('email', formData.email.trim());
      payload.append('phone', formData.phone.trim());
      payload.append('portfolioUrl', formData.portfolioUrl.trim());
      payload.append('resumeText', formData.resumeText.trim());
      payload.append('coverLetter', formData.coverLetter.trim());
      payload.append('website_hp', formData.website_hp);
      if (resumeFile) {
        payload.append('resumeFile', resumeFile);
      }

      const res = await fetch('/api/applications', {
        method: 'POST',
        body: payload,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application.');
      }

      setSavedFileName(data.application?.resumeFileName || null);
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Unable to submit application.');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 text-center max-w-xl mx-auto shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-[#0A1628] mb-2">Application Saved</h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          Thank you, <span className="font-semibold text-[#0A1628]">{formData.fullName}</span>. Your application for{' '}
          <span className="text-[#2563EB] font-semibold">{selectedRoleLabel}</span> has been recorded for review by our Narhe, Pune hiring team.
        </p>
        {savedFileName && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600 mb-4">
            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Attached: {savedFileName}</span>
          </div>
        )}
        <p className="text-xs font-mono text-slate-500">
          Direct recruitment desk: hrd@adimire.com
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-5"
    >
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        value={formData.website_hp}
        onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
        className="hidden"
        aria-hidden="true"
      />

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!careerId && availableRoles.length > 0 && (
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Position Applying For <span className="text-[#2563EB]">*</span>
          </label>
          <select
            required
            value={selectedCareerId}
            onChange={(e) => setSelectedCareerId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm"
          >
            {availableRoles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title} ({r.type.replace('_', ' ')} — {r.department})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Full Legal Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Email Address <span className="text-[#2563EB]">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Phone Number <span className="text-[#2563EB]">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            GitHub / Portfolio URL
          </label>
          <input
            type="url"
            value={formData.portfolioUrl}
            onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
            placeholder="https://github.com/username"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm"
          />
        </div>
      </div>

      {/* Secure Resume File Upload */}
      <div>
        <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
          Upload Resume (.PDF, .DOC, .DOCX — Max 5 MB)
        </label>
        <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 hover:border-blue-300 transition-colors">
          {resumeFile ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-[#0A1628] font-medium truncate">
                <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span className="truncate">{resumeFile.name}</span>
                <span className="text-slate-400 font-mono shrink-0">
                  ({Math.ceil(resumeFile.size / 1024)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setResumeFile(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500"
                aria-label="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col sm:flex-row items-center justify-center gap-2 cursor-pointer text-xs text-slate-600 py-2">
              <Upload className="w-4 h-4 text-[#2563EB]" />
              <span>
                <strong className="text-[#2563EB]">Choose a resume file</strong> from your device (.pdf, .doc, .docx)
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
          Resume Summary / External Drive Link
        </label>
        <textarea
          rows={3}
          value={formData.resumeText}
          onChange={(e) => setFormData({ ...formData, resumeText: e.target.value })}
          placeholder="Optional brief technical summary or external link..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm resize-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
          Cover Note
        </label>
        <textarea
          rows={3}
          value={formData.coverLetter}
          onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
          placeholder="Share projects you have built or why you are interested in this role..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3.5 rounded-xl font-semibold text-white bg-[#0A1628] hover:bg-[#2563EB] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Uploading &amp; Submitting...</span>
          </>
        ) : (
          <>
            <span>Submit Application</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
