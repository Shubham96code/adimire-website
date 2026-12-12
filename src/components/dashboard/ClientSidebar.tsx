'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  LayoutDashboard,
  FolderGit2,
  FolderOpen,
  LifeBuoy,
  MessageSquare,
  UserCircle,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  PlusCircle,
} from 'lucide-react';

interface ClientSidebarProps {
  user: {
    name: string;
    email: string;
    role: 'ADMIN' | 'EDITOR' | 'CLIENT';
  };
}

export default function ClientSidebar({ user }: ClientSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navLinks = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Project Tracking', href: '/dashboard/projects', icon: FolderGit2 },
    { name: 'Documents', href: '/dashboard/documents', icon: FolderOpen },
    { name: 'Support Requests', href: '/dashboard/support', icon: LifeBuoy },
    { name: 'My Inquiries', href: '/dashboard/inquiries', icon: MessageSquare },
    { name: 'Profile Settings', href: '/dashboard/profile', icon: UserCircle },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
        <Link href="/dashboard">
          <AdimireLogo size="sm" theme="light" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-[#0A1628] hover:bg-slate-100"
          aria-label="Toggle client portal navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 lg:w-64 shrink-0 bg-[#0A1628] text-white flex flex-col justify-between transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="overflow-y-auto flex-1">
          <div className="p-5 border-b border-white/10">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <AdimireLogo size="sm" theme="dark" />
            </Link>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-400/30 text-[10px] font-mono uppercase tracking-wider text-sky-300">
                Client Portal
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-mono uppercase tracking-wider text-slate-300">
                {user.role}
              </span>
            </div>
          </div>

          <div className="p-4 border-b border-white/10 bg-white/[0.03]">
            <div className="text-xs font-semibold text-white truncate">{user.name}</div>
            <div className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</div>
          </div>

          <nav className="p-3 space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/dashboard'
                  ? pathname === '/dashboard'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-white/10">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-sky-300 hover:bg-white/10 transition-all"
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>Submit New Inquiry</span>
              </Link>

              {(user.role === 'ADMIN' || user.role === 'EDITOR') && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-emerald-300 hover:bg-white/10 transition-all"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Open Admin Console</span>
                </Link>
              )}
            </div>
          </nav>
        </div>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>Back to Public Site</span>
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-all disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{loggingOut ? 'Signing Out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
