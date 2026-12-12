'use client';

import React, { useState } from 'react';
import { Link, usePathname, useRouter } from '@/lib/navigation';
import { useAuth } from '@/lib/auth-context';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Calendar,
  Briefcase,
  Cpu,
  Layers,
  Building2,
  FolderKanban,
  FileText,
  UserCheck,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  UserCircle,
  LifeBuoy,
  FileEdit,
  MessageSquareQuote,
  Image as ImageIcon,
} from 'lucide-react';

interface AdminSidebarProps {
  user: {
    name: string;
    email: string;
    role: 'ADMIN' | 'EDITOR';
  };
}

export default function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isAdmin = user.role === 'ADMIN';

  const contentLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Homepage & About', href: '/admin/pages', icon: FileEdit },
    { name: 'Services CMS', href: '/admin/services', icon: Cpu },
    { name: 'Portfolio CMS', href: '/admin/portfolio', icon: FolderKanban },
    { name: 'Content & Blogs', href: '/admin/content', icon: FileText },
    { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
    { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
    { name: 'Industries CMS', href: '/admin/industries', icon: Building2 },
    { name: 'Products CMS', href: '/admin/products', icon: Layers },
  ];

  const adminOnlyLinks = [
    { name: 'Users & Milestones', href: '/admin/users', icon: Users },
    { name: 'Inquiries', href: '/admin/inquiries', icon: MessageSquare },
    { name: 'Demo Requests', href: '/admin/demos', icon: Calendar },
    { name: 'Support Tickets', href: '/admin/support', icon: LifeBuoy },
    { name: 'Careers & Jobs', href: '/admin/careers', icon: Briefcase },
    { name: 'Job Applications', href: '/admin/applications', icon: UserCheck },
    { name: 'Site Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      router.push('/admin/login');
    }
  };

  const renderLink = (item: { name: string; href: string; icon: React.ComponentType<{ className?: string }> }) => {
    const Icon = item.icon;
    const isActive =
      item.href === '/admin'
        ? pathname === '/admin'
        : pathname === item.href ||
          pathname.startsWith(`${item.href}/`) ||
          (item.href === '/admin/inquiries' && pathname.startsWith('/admin/leads')) ||
          (item.href === '/admin/content' && pathname.startsWith('/admin/blogs'));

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
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
        <Link href="/admin">
          <AdimireLogo size="sm" theme="light" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-[#0A1628] hover:bg-slate-100"
          aria-label="Toggle admin sidebar"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Backdrop */}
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
                Enterprise Console
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                  isAdmin
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                    : 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                }`}
              >
                {user.role}
              </span>
            </div>
          </div>

          <div className="p-4 border-b border-white/10 bg-white/[0.03]">
            <div className="text-xs font-semibold text-white truncate">{user.name}</div>
            <div className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</div>
          </div>

          <div className="p-3 space-y-5">
            <div>
              <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Editorial & CMS
              </div>
              <nav className="space-y-1">{contentLinks.map(renderLink)}</nav>
            </div>

            {isAdmin && (
              <div>
                <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Operations & RBAC
                </div>
                <nav className="space-y-1">{adminOnlyLinks.map(renderLink)}</nav>
              </div>
            )}
          </div>
        </div>

        <div className="p-3 border-t border-white/10 space-y-1 bg-[#0A1628]">
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all"
          >
            <UserCircle className="w-4 h-4 shrink-0" />
            <span>Personal Portal</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-all disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{loggingOut ? 'Signing Out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
