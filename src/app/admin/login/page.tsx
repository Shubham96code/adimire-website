'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { Lock, Mail, ArrowRight, Loader2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@adimire.com');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // Check if redirect error parameter is in URL
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const err = params.get('error');
      if (err === 'invalid_credentials') {
        setErrorMessage('Invalid administrator email or password.');
      } else if (err === 'missing_credentials') {
        setErrorMessage('Please provide both administrator email and password.');
      } else if (err) {
        setErrorMessage('Authentication error. Please verify your credentials.');
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Hard redirect ensures the browser attaches newly set HTTP-only cookie
      window.location.href = '/admin';
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Login failed');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-background relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow-orange w-96 h-96 -top-20 -left-20 opacity-40 pointer-events-none" />
      <div className="ambient-glow-amber w-96 h-96 -bottom-20 -right-20 opacity-30 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center group mb-4">
            <AdimireLogo size="lg" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">Operations Console</h1>
          <p className="text-xs font-mono text-text-muted mt-1.5 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-accent-orange" />
            <span>Restricted Access • Administrator Authentication</span>
          </p>
        </div>

        {/* Card */}
        <div className="editorial-card p-7 sm:p-9 bg-white border border-black/[0.08] shadow-subtle-md">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form
            action="/api/auth/login"
            method="POST"
            onSubmit={handleLogin}
            className="space-y-5"
          >
            <div>
              <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@adimire.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-black/[0.1] focus:border-accent-orange focus:bg-white focus:ring-2 focus:ring-accent-orange/15 focus:outline-none text-brand-dark text-sm font-medium transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                Access Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  name="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-black/[0.1] focus:border-accent-orange focus:bg-white focus:ring-2 focus:ring-accent-orange/15 focus:outline-none text-brand-dark text-sm font-medium transition-all"
                />
              </div>
            </div>

            {/* Default credentials hint */}
            <div className="p-3.5 rounded-xl bg-accent-peach border border-orange-200 text-xs text-brand-dark">
              <div className="text-[10px] font-mono uppercase tracking-wider text-accent-orange font-bold mb-1">
                Demo Credentials Pre-filled
              </div>
              <div className="font-mono text-xs text-text-primary">
                Email: <span className="font-bold text-brand-dark">admin@adimire.com</span>
              </div>
              <div className="font-mono text-xs text-text-primary">
                Password: <span className="font-bold text-brand-dark">admin123</span>
              </div>
            </div>

            {/* High-Contrast Prominent Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl font-bold text-white bg-brand-dark hover:bg-accent-orange active:scale-[0.99] transition-all duration-200 shadow-md hover:shadow-orange-soft flex items-center justify-center gap-2.5 text-sm cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Console</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-black/[0.06] text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-text-muted hover:text-accent-orange transition-colors inline-flex items-center gap-1"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
