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
    website_hp: '',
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
      <div className={`rounded-3xl bg-white p-8 sm:p-12 text-center max-w-xl mx-auto border border-slate-200 shadow-sm ${className}`}>
        <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 mx-auto flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-[#0A1628] mb-2">Demo Request Recorded</h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Thank you, <span className="text-[#0A1628] font-semibold">{formData.fullName}</span>. Your walkthrough request has been logged for review by our Pune engineering team.
        </p>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-600 mb-8">
          Request ID: <span className="text-blue-600 font-bold">{requestId}</span>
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
              website_hp: '',
            });
          }}
          className="px-6 py-2.5 rounded-xl bg-blue-50 text-blue-700 font-semibold text-sm hover:bg-blue-100 transition-all border border-blue-200"
        >
          Book Another Session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 shadow-sm ${className}`}>
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Anti-bot honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="demo_website_hp">Website</label>
        <input
          id="demo_website_hp"
          type="text"
          name="website_hp"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_hp}
          onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Full Name <span className="text-blue-600">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Work Email <span className="text-blue-600">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Phone Number <span className="text-blue-600">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Organization Pvt Ltd"
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Software Product <span className="text-blue-600">*</span>
          </label>
          <select
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:outline-none text-[#0A1628] text-sm transition-all"
          >
            {productsList.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Estimated Team Size
          </label>
          <select
            value={formData.teamSize}
            onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:outline-none text-[#0A1628] text-sm transition-all"
          >
            {teamSizes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:outline-none text-[#0A1628] text-sm transition-all"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-[#0A1628] uppercase mb-2">
          Specific Use Cases or Requirements
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Outline the modules, roles, or integration workflows you would like to inspect..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 focus:outline-none text-[#0A1628] text-sm transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-4 rounded-xl font-semibold text-white bg-[#0A1628] hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 text-sm sm:text-base"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Submitting Demo Request...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Confirm Live Demo Request</span>
          </>
        )}
      </button>
    </form>
  );
}
