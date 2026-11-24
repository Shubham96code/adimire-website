'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  User,
  Mail,
  Building2,
  Phone,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    password: '',
    confirmPassword: '',
    website_hp: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed.');
      }

      window.location.href = data.redirectTo || '/dashboard';
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to register.');
      setIsLoading(false);
    }
  };

  const hasMinLen = formData.password.length >= 8;
  const hasMixed = /[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password);
  const hasDigit = /[0-9]/.test(formData.password);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg mx-auto relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center mb-5">
            <AdimireLogo size="lg" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A1628]">
            Create Client Account
          </h1>
          <p className="text-xs text-slate-600 mt-2">
            Track submitted inquiries, view project milestone updates, and manage your organization profile.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 shadow-[0_16px_40px_-12px_rgba(10,22,40,0.08)]">
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Hidden honeypot field */}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Work Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Company (Optional)
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Organization name"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Phone (Optional)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Min 8 characters"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A1628] uppercase tracking-wider mb-1.5">
                  Confirm Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Repeat password"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white focus:outline-none text-sm text-[#0A1628]"
                  />
                </div>
              </div>
            </div>

            {/* Password checklist */}
            <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 pt-1">
              <span className={`inline-flex items-center gap-1 ${hasMinLen ? 'text-emerald-600 font-medium' : ''}`}>
                <CheckCircle2 className="w-3 h-3" /> 8+ chars
              </span>
              <span className={`inline-flex items-center gap-1 ${hasMixed ? 'text-emerald-600 font-medium' : ''}`}>
                <CheckCircle2 className="w-3 h-3" /> Upper &amp; lowercase
              </span>
              <span className={`inline-flex items-center gap-1 ${hasDigit ? 'text-emerald-600 font-medium' : ''}`}>
                <CheckCircle2 className="w-3 h-3" /> Number
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 mt-2 rounded-xl font-semibold text-white bg-[#0A1628] hover:bg-[#2563EB] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Client Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center space-y-2">
            <p className="text-xs text-slate-600">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-[#2563EB] hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
