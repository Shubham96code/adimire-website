import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Link, useRouter, useSearchParams } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { usePageMeta } from '@/lib/seo';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  Lock,
  Mail,
  ArrowRight,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';

export default function AdminLoginPage() {
  usePageMeta('Admin Operations Console Sign In');
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading, refreshAuth, logout } = useAuth();
  const rawNext = searchParams.get('next') || '/admin';
  const nextParam = rawNext.startsWith('/admin') ? rawNext : '/admin';
  const errorParam = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (errorParam === 'invalid_credentials') {
      setErrorMessage('Invalid administrator credentials.');
    } else if (errorParam === 'missing_credentials') {
      setErrorMessage('Please enter both email address and password.');
    }
  }, [errorParam]);

  if (!loading && user && (user.role === 'ADMIN' || user.role === 'EDITOR')) {
    return <Navigate to={nextParam} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !password) {
      setErrorMessage('Please enter both administrator email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, next: nextParam }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.');
      }

      if (data.user?.role === 'CLIENT') {
        await logout();
        setErrorMessage('Access denied: this login is restricted to ADIMIRE ENT administrators and editors.');
        setIsLoading(false);
        return;
      }

      await refreshAuth();
      router.replace(data.redirectTo || '/admin');
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to sign in.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071326] via-[#050B16] to-[#040812] flex flex-col justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="w-full max-w-md mx-auto relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center mb-5">
            <AdimireLogo size="lg" theme="dark" />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Admin{' '}
            <em className="font-serif italic font-normal text-cyan-300">Operations</em>
          </h1>
          <p className="text-xs text-slate-300 mt-2 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
            <span>Centralized Website CMS &amp; Admin Panel</span>
          </p>
        </div>

        <div className="peach-glass-card rounded-3xl p-7 sm:p-9">
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="admin-login-email" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  id="admin-login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@adimire.com"
                  className="peach-input w-full min-h-[44px] pl-10 pr-4 py-3 rounded-xl text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="admin-login-password" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-cyan-300 hover:underline min-h-[44px] inline-flex items-center"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  id="admin-login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="peach-input w-full min-h-[44px] pl-10 pr-11 py-3 rounded-xl text-sm transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[44px] py-3.5 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 active:scale-[0.99] transition-all duration-200 shadow-sm flex items-center justify-center gap-2 text-sm disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Access Admin Console</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center space-y-2">
            <Link href="/" className="text-xs text-slate-300 hover:text-white transition-colors block">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
