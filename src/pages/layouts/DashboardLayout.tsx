import React from 'react';
import { Outlet } from 'react-router-dom';
import { RequireAuth, useAuth } from '@/lib/auth-context';
import ClientSidebar from '@/components/dashboard/ClientSidebar';

function DashboardShell({ children }: { children?: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1628] flex flex-col lg:flex-row">
      <ClientSidebar
        user={{
          name: user.name,
          email: user.email,
          role: user.role,
        }}
      />
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children?: React.ReactNode }) {
  return (
    <RequireAuth>
      <DashboardShell>{children}</DashboardShell>
    </RequireAuth>
  );
}
