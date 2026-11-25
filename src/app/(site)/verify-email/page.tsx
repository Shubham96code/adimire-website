'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AdimireLogo from '@/components/ui/AdimireLogo';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

function VerifyEmailInner() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your email address...');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Verification token missing.');
      return;
    }

    fetch('/api/auth/verify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Verification failed.');
        setStatus('success');
        setMessage(data.message || 'Email verified successfully.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Verification link is invalid.');
      });
  }, [token]);

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 px-4">
      <div className="w-full max-w-md mx-auto peach-glass-card rounded-3xl p-8 text-center space-y-5">
        <div className="flex justify-center">
          <AdimireLogo size="md" theme="dark" />
        </div>
        {status === 'loading' && <Loader2 className="w-8 h-8 animate-spin text-cyan-300 mx-auto" />}
        {status === 'success' && <CheckCircle2 className="w-10 h-10 text-emerald-300 mx-auto" />}
        {status === 'error' && <AlertCircle className="w-10 h-10 text-rose-300 mx-auto" />}
        <h1 className="text-2xl font-light text-white tracking-tight">
          Email{' '}
          <em className="font-serif italic font-normal text-cyan-300">Verification</em>
        </h1>
        <p className="text-sm text-slate-300">{message}</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center w-full min-h-[44px] py-3 rounded-full font-semibold text-[#0A1628] bg-white hover:bg-cyan-100 text-sm transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <VerifyEmailInner />
    </Suspense>
  );
}
