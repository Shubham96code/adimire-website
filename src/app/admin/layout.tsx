import React from 'react';
import { getSessionFromCookies } from '@/lib/auth';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionFromCookies();

  // If no active session, render children directly (allows login page)
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background flex text-text-primary">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="px-6 sm:px-8 py-4 border-b border-border-glass bg-white/70 backdrop-blur-xl flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-text-secondary">Console /</span>
            <span className="text-accent-orange font-semibold">Production Environment</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-text-primary font-semibold">{session.name}</span>
              <span className="text-text-secondary">({session.role})</span>
            </div>
          </div>
        </header>

        <main className="p-6 sm:p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
