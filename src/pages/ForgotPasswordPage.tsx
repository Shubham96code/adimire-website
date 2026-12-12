import React, { useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { Mail, ArrowRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ForgotPasswordPage() {
  usePageMeta('Forgot Password | Adimire Ent');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setResponseMsg('');
    setIsLoading(true);

    try {
      const res = await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed.');
      setResponseMsg(data.message);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to process request.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center mb-5">
            <AdimireLogo size="lg" theme="dark" />
          </Link>
          <h1 className="text-3xl font-light text-white tracking-tight">
            Reset Your{' '}
            <em className="font-serif italic font-normal text-cyan-300">Password</em>
          </h1>
          <p className="text-xs text-slate-300 mt-1.5">
            Enter your registered email address to request a password reset.
          </p>
        </div>

        <div className="peach-glass-card rounded-3xl p-7 sm:p-9">
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {responseMsg ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-slate-100 text-xs flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>{responseMsg}</span>
              </div>
              <Link
                href="/login"
                className="w-full min-h-[44px] py-3 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 transition-all flex items-center justify-center gap-2 text-sm"
              >
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                  Registered Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="peach-input w-full min-h-[44px] pl-10 pr-4 py-3 rounded-xl text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[44px] py-3.5 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Request Password Reset</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <Link href="/login" className="text-xs font-medium text-cyan-300 hover:underline min-h-[44px] inline-flex items-center">
              ← Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
