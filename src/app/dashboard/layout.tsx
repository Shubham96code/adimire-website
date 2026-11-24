import React from 'react';
import { requireAuthPage } from '@/lib/rbac';
import ClientSidebar from '@/components/dashboard/ClientSidebar';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAuthPage('/dashboard');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1628] flex flex-col lg:flex-row">
      <ClientSidebar
        user={{
          name: user.name,
          email: user.email,
          role: user.role,
        }}
      />
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
