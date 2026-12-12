'use client';

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';

interface LeadFormProps {
  initialService?: string;
  source?: string;
  className?: string;
}

export default function LeadForm({
  initialService = '',
  source = 'contact_form',
  className = '',
}: LeadFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: initialService || 'Web Development',
    budget: 'To be discussed',
    message: '',
    website_hp: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [leadId, setLeadId] = useState('');

  const servicesList = [
    'Web Development',
    'Mobile App Development',
    'AI & Machine Learning',
    'Cloud Computing',
    'DevOps & Automation',
    'SaaS Development',
    'UI/UX Design',
    'Custom Software',
    'Product Prototype / Consultation',
  ];

  const budgetOptions = [
    'To be discussed',
    'Under $5,000',
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000+',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (formData.fullName.trim().length < 2) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (formData.message.trim().length < 15) {
      setStatus('error');
      setErrorMessage('Please provide at least 15 characters describing your project scope.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await apiFetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setLeadId(data.lead?.id || 'INQ-SAVED');
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    }
  };

  if (status === 'success') {
    return (
      <div className={`peach-glass-card rounded-3xl p-8 sm:p-10 text-center max-w-xl mx-auto ${className}`}>
        <div className="w-14 h-14 rounded-2xl bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">
          Inquiry Registered in Our Queue
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Thank you, <span className="font-semibold text-white">{formData.fullName}</span>. Your project specification has been saved directly to our engineering review database. For urgent matters, reach us at{' '}
          <a href="mailto:hrd@adimire.com" className="text-cyan-300 font-medium hover:underline">
            hrd@adimire.com
          </a>{' '}
          or +91 9766188988.
        </p>
        <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 font-mono text-xs text-slate-200 mb-6">
          Reference ID: <span className="text-cyan-300 font-bold">{leadId}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              company: '',
              service: initialService || 'Web Development',
              budget: 'To be discussed',
              message: '',
              website_hp: '',
            });
          }}
          className="min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] font-semibold text-xs hover:bg-cyan-100 transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`peach-glass-card rounded-3xl p-6 sm:p-9 ${className}`}
      noValidate
    >
      {/* Hidden anti-spam honeypot */}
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

      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Full Name <span className="text-cyan-300">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Email Address <span className="text-cyan-300">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@company.com"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Company / Organization
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Organization name"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Service Required <span className="text-cyan-300">*</span>
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {!servicesList.includes(formData.service) && formData.service && (
              <option className="bg-[#0A1628] text-white" value={formData.service}>
                {formData.service}
              </option>
            )}
            {servicesList.map((srv) => (
              <option className="bg-[#0A1628] text-white" key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
            Project Budget
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {budgetOptions.map((b) => (
              <option className="bg-[#0A1628] text-white" key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1.5">
          Project Description <span className="text-cyan-300">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Outline your technical goals, users, target timeline, and key workflows..."
          className="peach-input w-full px-4 py-3 rounded-xl text-sm transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full min-h-[44px] py-3.5 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Project Inquiry</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-300">
        <ShieldCheck className="w-4 h-4 text-cyan-300" />
        <span>Validated server-side storage • Registered users can track inquiries in Client Dashboard</span>
      </div>
    </form>
  );
}
