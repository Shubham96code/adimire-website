'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface CareerApplicationFormProps {
  careerId: string;
  roleTitle: string;
}

export default function CareerApplicationForm({ careerId, roleTitle }: CareerApplicationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    resumeText: '',
    coverLetter: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          careerId,
          ...formData,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application.');
      }

      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Error submitting application.');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass-panel-heavy rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto shadow-glass-lg">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h4 className="text-2xl font-bold text-text-primary mb-2">Application Received!</h4>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">
          Thank you, <span className="text-text-primary font-semibold">{formData.fullName}</span>. Your application for <span className="text-accent-orange font-semibold">{roleTitle}</span> has been routed to our hiring team.
        </p>
        <p className="text-xs font-mono text-text-secondary">
          We will review your portfolio and get in touch via email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel-heavy rounded-3xl p-6 sm:p-10 border border-border-glass shadow-glass-md">
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Full Legal Name <span className="text-accent-orange">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Sameer Kulkarni"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Email Address <span className="text-accent-orange">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="sameer@gmail.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Phone Number <span className="text-accent-orange">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            GitHub / Portfolio URL
          </label>
          <input
            type="url"
            value={formData.portfolioUrl}
            onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
            placeholder="https://github.com/username or https://portfolio.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
          Resume Link / Plaintext Summary
        </label>
        <textarea
          rows={3}
          value={formData.resumeText}
          onChange={(e) => setFormData({ ...formData, resumeText: e.target.value })}
          placeholder="Paste link to Google Drive / LinkedIn or summarize your technical background..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all resize-none shadow-sm"
        />
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
          Why Adimire Ent? (Brief Note)
        </label>
        <textarea
          rows={3}
          value={formData.coverLetter}
          onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
          placeholder="Tell us what excites you about building high-performance modern digital platforms..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all resize-none shadow-sm"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-orange hover:opacity-95 shadow-glow-orange transition-all flex items-center justify-center gap-2 group disabled:opacity-50 text-sm sm:text-base"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Submitting Application...</span>
          </>
        ) : (
          <>
            <span>Submit Application</span>
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>
    </form>
  );
}
