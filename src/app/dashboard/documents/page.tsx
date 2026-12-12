import React from 'react';
import Link from 'next/link';
import { requireAuthPage } from '@/lib/rbac';
import DocumentsManagerClient from '@/components/dashboard/DocumentsManagerClient';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ClientDocumentsPage() {
  await requireAuthPage('/dashboard/documents');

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
          Documents Management
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Exchange proposals, architecture specs, deliverables, and agreements securely.
        </p>
      </div>

      <DocumentsManagerClient />
    </div>
  );
}
