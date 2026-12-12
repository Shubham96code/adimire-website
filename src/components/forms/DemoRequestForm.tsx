'use client';

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Calendar, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';

interface DemoRequestFormProps {
  initialProduct?: string;
  className?: string;
}

const PRODUCTS_LIST = [
  'Adimire PropSpace™ (Real Estate)',
  'Adimire KisanSetu™ (AgriTech & Mandi)',
  'Adimire MedPulse™ (Hospital EHR & OS)',
  'Adimire CommerceCraft™ (Headless E-Commerce)',
  'Adimire DineFlow™ (Restaurant POS & KDS)',
  'Adimire CoreSync™ (Enterprise ERP & CRM)',
  'Adimire ResidentOS™ (Society & Community)',
];

const PRODUCT_ALIAS_MAP: Record<string, string> = {
  'real-estate-management': 'Adimire PropSpace™ (Real Estate)',
  propspace: 'Adimire PropSpace™ (Real Estate)',
  'farmer-connect-platform': 'Adimire KisanSetu™ (AgriTech & Mandi)',
  kisansetu: 'Adimire KisanSetu™ (AgriTech & Mandi)',
  'hospital-management-system': 'Adimire MedPulse™ (Hospital EHR & OS)',
  medpulse: 'Adimire MedPulse™ (Hospital EHR & OS)',
  'commercial-ecommerce': 'Adimire CommerceCraft™ (Headless E-Commerce)',
  commercecraft: 'Adimire CommerceCraft™ (Headless E-Commerce)',
  'restaurant-billing-pos': 'Adimire DineFlow™ (Restaurant POS & KDS)',
  dineflow: 'Adimire DineFlow™ (Restaurant POS & KDS)',
  'crm-erp-solutions': 'Adimire CoreSync™ (Enterprise ERP & CRM)',
  coresync: 'Adimire CoreSync™ (Enterprise ERP & CRM)',
  'society-management-software': 'Adimire ResidentOS™ (Society & Community)',
  residentos: 'Adimire ResidentOS™ (Society & Community)',
};

function resolveInitialProduct(raw?: string): string {
  if (!raw) return PRODUCTS_LIST[0];
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (PRODUCT_ALIAS_MAP[lower]) return PRODUCT_ALIAS_MAP[lower];
  const exactMatch = PRODUCTS_LIST.find((p) => p.toLowerCase() === lower);
  if (exactMatch) return exactMatch;
  const partialMatch = PRODUCTS_LIST.find(
    (p) => p.toLowerCase().includes(lower) || lower.includes(p.split(' ')[1]?.toLowerCase() || '')
  );
  return partialMatch || PRODUCTS_LIST[0];
}

export default function DemoRequestForm({
  initialProduct = 'Adimire PropSpace™',
  className = '',
}: DemoRequestFormProps) {
  const defaultProduct = resolveInitialProduct(initialProduct);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    product: defaultProduct,
    teamSize: '10-25 users',
    preferredDate: '',
    message: '',
    website_hp: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [requestId, setRequestId] = useState('');

  const teamSizes = ['1-10 users', '10-25 users', '25-50 users', '50-100 users', '100+ users'];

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
      setErrorMessage('Please enter a valid work email address.');
      return;
    }
    if (formData.phone.trim().length < 7) {
      setStatus('error');
      setErrorMessage('Please enter a valid contact phone number.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await apiFetch('/api/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit demo request.');
      }

      setRequestId(data.demo?.id || 'DEMO-SAVED');
      setStatus('success');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred.');
    }
  };

  if (status === 'success') {
    return (
      <div className={`peach-glass-card rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto ${className}`}>
        <div className="w-16 h-16 rounded-2xl bg-cyan-400/15 border border-cyan-400/35 text-cyan-300 mx-auto flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-semibold text-white mb-2">Demo Request Recorded</h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-6">
          Thank you, <span className="text-white font-semibold">{formData.fullName}</span>. Your walkthrough request has been logged for review by our Pune engineering team.
        </p>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/15 font-mono text-xs text-slate-200 mb-8">
          Request ID: <span className="text-cyan-300 font-bold">{requestId}</span>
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
              product: defaultProduct,
              teamSize: '10-25 users',
              preferredDate: '',
              message: '',
              website_hp: '',
            });
          }}
          className="min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] font-semibold text-sm hover:bg-cyan-100 transition-all"
        >
          Book Another Session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`peach-glass-card rounded-3xl p-6 sm:p-10 ${className}`}>
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-sm flex items-center gap-3">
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
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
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
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Work Email <span className="text-cyan-300">*</span>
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
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Phone Number <span className="text-cyan-300">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Company Name
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Organization Pvt Ltd"
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Software Product <span className="text-cyan-300">*</span>
          </label>
          <select
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {PRODUCTS_LIST.map((p) => (
              <option className="bg-[#0A1628] text-white" key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Estimated Team Size
          </label>
          <select
            value={formData.teamSize}
            onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          >
            {teamSizes.map((t) => (
              <option className="bg-[#0A1628] text-white" key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            className="peach-input w-full min-h-[44px] px-4 py-3 rounded-xl text-sm transition-all"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-200 uppercase mb-2">
          Specific Use Cases or Requirements
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Outline the modules, roles, or integration workflows you would like to inspect..."
          className="peach-input w-full px-4 py-3 rounded-xl text-sm transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full min-h-[44px] py-4 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 text-sm sm:text-base"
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
