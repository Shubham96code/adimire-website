import React from 'react';
import { Outlet } from 'react-router-dom';
import { RequireRole, useAuth } from '@/lib/auth-context';
import AdminSidebar from '@/components/admin/AdminSidebar';

function AdminShell({ children }: { children?: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return null;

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
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: { children?: React.ReactNode }) {
  return (
    <RequireRole allowedRoles={['ADMIN', 'EDITOR']}>
      <AdminShell>{children}</AdminShell>
    </RequireRole>
  );
}
