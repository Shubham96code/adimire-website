'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck } from 'lucide-react';

interface LeadFormProps {
  initialService?: string;
  className?: string;
}

export default function LeadForm({ initialService = '', className = '' }: LeadFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: initialService || 'Website Development',
    budget: '$15,000 - $30,000',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [leadId, setLeadId] = useState('');

  const servicesList = [
    'Custom Software Development',
    'Website Development',
    'Mobile Application Development',
    'AI & Automation',
    'Cloud Computing & DevOps',
    'UI/UX Design',
    'E-commerce Development',
    'Digital Transformation',
    'Enterprise Software / ERP Consultation',
    'Other / Enterprise Advisory',
  ];

  const budgetOptions = [
    'Under $5,000',
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000 - $60,000',
    '$60,000+',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setLeadId(data.lead?.id || 'ADM-' + Math.floor(1000 + Math.random() * 9000));
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred.');
    }
  };

  if (status === 'success') {
    return (
      <div className={`glass-panel-heavy rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto shadow-glass-lg ${className}`}>
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Inquiry Received Successfully</h3>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">
          Thank you, <span className="text-text-primary font-semibold">{formData.fullName}</span>. Our technical solutions team will review your project brief and get back to you within 24 hours.
        </p>
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 font-mono text-xs text-text-secondary mb-8 shadow-sm">
          Reference Ticket: <span className="text-accent-orange font-bold">{leadId}</span>
        </div>
        <button
          onClick={() => {
            setStatus('idle');
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              company: '',
              service: 'Website Development',
              budget: '$15,000 - $30,000',
              message: '',
            });
          }}
          className="px-6 py-2.5 rounded-xl bg-accent-peach text-accent-orange font-semibold text-sm hover:bg-orange-100 transition-all border border-orange-200"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`glass-panel-heavy rounded-3xl p-6 sm:p-10 border border-border-glass shadow-glass-md ${className}`}>
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Full Name <span className="text-accent-orange">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Work Email <span className="text-accent-orange">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="rahul@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Apex Technologies Ltd."
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Interested Service <span className="text-accent-orange">*</span>
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          >
            {servicesList.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Target Budget Range
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:outline-none text-text-primary text-sm transition-all shadow-sm"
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
        <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
          Project Overview & Objectives <span className="text-accent-orange">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Briefly describe your goals, required timeline, and key requirements..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all resize-none shadow-sm"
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
            <span>Transmitting Project Brief...</span>
          </>
        ) : (
          <>
            <span>Submit Project Inquiry</span>
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-secondary">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Non-Disclosure Agreement (NDA) Protected • 100% Confidential</span>
      </div>
    </form>
  );
}
