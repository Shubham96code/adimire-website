'use client';

import React, { useState } from 'react';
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
      const res = await fetch('/api/leads', {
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
      <div className={`bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 text-center max-w-xl mx-auto shadow-sm ${className}`}>
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-[#0A1628] mb-2">
          Inquiry Registered in Our Queue
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Thank you, <span className="font-semibold text-[#0A1628]">{formData.fullName}</span>. Your project specification has been saved directly to our engineering review database. For urgent matters, reach us at{' '}
          <a href="mailto:hrd@adimire.com" className="text-[#2563EB] font-medium hover:underline">
            hrd@adimire.com
          </a>{' '}
          or +91 9766188988.
        </p>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-600 mb-6">
          Reference ID: <span className="text-[#2563EB] font-bold">{leadId}</span>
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
          className="px-6 py-2.5 rounded-xl bg-[#0A1628] text-white font-semibold text-xs hover:bg-[#2563EB] transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/80 shadow-[0_12px_36px_-10px_rgba(10,22,40,0.06)] ${className}`}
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
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Full Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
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
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Company / Organization
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Organization name"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Service Required <span className="text-[#2563EB]">*</span>
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
          >
            {!servicesList.includes(formData.service) && formData.service && (
              <option value={formData.service}>{formData.service}</option>
            )}
            {servicesList.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
            Project Budget
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all"
          >
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
          Project Description <span className="text-[#2563EB]">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Outline your technical goals, users, target timeline, and key workflows..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-[#0A1628] text-sm transition-all resize-none"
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
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Project Inquiry</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500">
        <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
        <span>Validated server-side storage • Registered users can track inquiries in Client Dashboard</span>
      </div>
    </form>
  );
}
