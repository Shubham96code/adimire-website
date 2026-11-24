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
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4">
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-5">
        <AdimireLogo size="md" />
        {status === 'loading' && <Loader2 className="w-8 h-8 animate-spin text-[#2563EB] mx-auto" />}
        {status === 'success' && <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />}
        {status === 'error' && <AlertCircle className="w-10 h-10 text-rose-600 mx-auto" />}
        <h1 className="text-xl font-bold text-[#0A1628]">Email Verification</h1>
        <p className="text-sm text-slate-600">{message}</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center w-full py-3 rounded-xl font-semibold text-white bg-[#0A1628] hover:bg-[#2563EB] text-sm"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC]" />}>
      <VerifyEmailInner />
    </Suspense>
  );
}
