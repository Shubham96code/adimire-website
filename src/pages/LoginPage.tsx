import React, { useState, useEffect } from 'react';
import { Link, useRouter, useSearchParams } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { RedirectIfAuthenticated, useAuth } from '@/lib/auth-context';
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

function LoginFormInner() {
  usePageMeta('Sign In | Adimire Ent');
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshAuth } = useAuth();
  const nextParam = searchParams.get('next') || '';
  const errorParam = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (errorParam === 'invalid_credentials') {
      setErrorMessage('Invalid email address or password.');
    } else if (errorParam === 'missing_credentials') {
      setErrorMessage('Please enter both email address and password.');
    } else if (errorParam === 'auth_callback_failed') {
      setErrorMessage('Authentication callback failed. Please sign in manually.');
    }
  }, [errorParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !password) {
      setErrorMessage('Please enter both email address and password.');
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

      await refreshAuth();
      router.replace(data.redirectTo || '/dashboard');
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to sign in.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex flex-col justify-center py-12 px-4 sm:px-6 relative overflow-hidden">
      <div className="w-full max-w-md mx-auto relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center mb-5">
            <AdimireLogo size="lg" theme="dark" />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Sign in to{' '}
            <em className="font-serif italic font-normal text-cyan-300">Adimire</em>
          </h1>
          <p className="text-xs text-slate-300 mt-2 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
            <span>Client Portal & Operations Console • Role-Protected Access</span>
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
              <label htmlFor="login-email" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="peach-input w-full min-h-[44px] pl-10 pr-4 py-3 rounded-xl text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="login-password" className="block text-xs font-semibold text-slate-200 uppercase tracking-wider">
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
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center space-y-2">
            <p className="text-xs text-slate-300">
              New client or project stakeholder?{' '}
              <Link href="/register" className="font-semibold text-cyan-300 hover:underline">
                Create an Account
              </Link>
            </p>
            <div>
              <Link href="/" className="text-xs text-slate-400 hover:text-white transition-colors">
                ← Return to Public Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <RedirectIfAuthenticated>
      <LoginFormInner />
    </RedirectIfAuthenticated>
  );
}
