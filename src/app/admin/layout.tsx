import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRolePage(['ADMIN', 'EDITOR'], '/admin');
  const adminOrEditorRole = user.role === 'ADMIN' ? 'ADMIN' : 'EDITOR';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1628] flex flex-col lg:flex-row">
      <AdminSidebar
        user={{
          name: user.name,
          email: user.email,
          role: adminOrEditorRole,
        }}
      />
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
