import React from 'react';
import Link from 'next/link';
import { requireAuthPage } from '@/lib/rbac';
import ProfileFormClient from '@/components/dashboard/ProfileFormClient';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ClientProfilePage() {
  const user = await requireAuthPage('/dashboard/profile');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-blue-600 mb-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard Overview</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">Profile Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Update your contact information, company details, and project notes.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <ProfileFormClient
          initialProfile={{
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            phone: user.phone,
            company: user.company,
            jobTitle: user.jobTitle,
            bio: user.bio,
            emailVerified: user.emailVerified,
          }}
        />
      </div>
    </div>
  );
}
