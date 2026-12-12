import React from 'react';
import Link from 'next/link';
import { requireAuthPage } from '@/lib/rbac';
import SupportTicketsClient from '@/components/dashboard/SupportTicketsClient';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ClientSupportPage() {
  await requireAuthPage('/dashboard/support');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-blue-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard Overview</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
          Support Requests
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Submit technical questions, scope adjustments, or billing requests directly to Adimire Ent.
        </p>
      </div>

      <SupportTicketsClient />
    </div>
  );
}
