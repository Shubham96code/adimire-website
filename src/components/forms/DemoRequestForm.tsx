'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';

interface DemoRequestFormProps {
  initialProduct?: string;
  className?: string;
}

export default function DemoRequestForm({
  initialProduct = 'Adimire PropSpace™',
  className = '',
}: DemoRequestFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    product: initialProduct,
    teamSize: '10-25 users',
    preferredDate: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [requestId, setRequestId] = useState('');

  const productsList = [
    'Adimire PropSpace™ (Real Estate)',
    'Adimire KisanSetu™ (AgriTech & Mandi)',
    'Adimire MedPulse™ (Hospital EHR & OS)',
    'Adimire DineFlow™ (Restaurant POS & KDS)',
    'Adimire CoreSync™ (Enterprise ERP & CRM)',
    'Adimire ResidentOS™ (Society & Community)',
  ];

  const teamSizes = ['1-10 users', '10-25 users', '25-50 users', '50-100 users', '100+ users'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit demo request.');
      }

      setRequestId(data.demo?.id || 'DEMO-' + Math.floor(1000 + Math.random() * 9000));
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred.');
    }
  };

  if (status === 'success') {
    return (
      <div className={`glass-panel-heavy rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto shadow-glass-lg ${className}`}>
        <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-200 text-accent-orange mx-auto flex items-center justify-center mb-6 shadow-glow-orange">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Live Demo Scheduled!</h3>
        <p className="text-sm text-text-secondary leading-relaxed mb-6">
          Thank you, <span className="text-text-primary font-semibold">{formData.fullName}</span>. A product specialist will contact you to confirm the Google Meet / Zoom invite and customize the demo environment for your workflow.
        </p>
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 font-mono text-xs text-text-secondary mb-8 shadow-sm">
          Request ID: <span className="text-accent-orange font-bold">{requestId}</span>
        </div>
        <button
          onClick={() => {
            setStatus('idle');
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              company: '',
              product: 'Adimire PropSpace™',
              teamSize: '10-25 users',
              preferredDate: '',
              message: '',
            });
          }}
          className="px-6 py-2.5 rounded-xl bg-accent-peach text-accent-orange font-semibold text-sm hover:bg-orange-100 transition-all border border-orange-200"
        >
          Book Another Session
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
            placeholder="e.g. Vikram Singhania"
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
            placeholder="vikram@singhania.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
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
            placeholder="+91 98220 12345"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Singhania Infra Pvt Ltd"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/10 focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Software Product <span className="text-accent-orange">*</span>
          </label>
          <select
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          >
            {productsList.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Estimated Team Size
          </label>
          <select
            value={formData.teamSize}
            onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          >
            {teamSizes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/80 focus:border-accent-orange focus:outline-none text-text-primary text-sm transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-primary uppercase mb-2">
          Specific Use Cases or Requirements
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="e.g. Would like to see the automated construction demand generation and unit availability pipeline..."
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
            <span>Reserving Product Specialist...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Confirm Live Demo Booking</span>
          </>
        )}
      </button>
    </form>
  );
}
