'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Globe,
  Layers,
  Building2,
  Award,
  BookOpen,
  Briefcase,
  Users2,
  Settings,
  LogOut,
  ExternalLink,
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      router.push('/admin/login');
    }
  };

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Customer Leads', href: '/admin/leads', icon: MessageSquare },
    { label: 'Demo Requests', href: '/admin/demos', icon: Calendar },
    { label: 'Services CMS', href: '/admin/services', icon: Globe },
    { label: 'Products CMS', href: '/admin/products', icon: Layers },
    { label: 'Industries CMS', href: '/admin/industries', icon: Building2 },
    { label: 'Portfolio CMS', href: '/admin/portfolio', icon: Award },
    { label: 'Blog Posts CMS', href: '/admin/blogs', icon: BookOpen },
    { label: 'Careers & Jobs', href: '/admin/careers', icon: Briefcase },
    { label: 'Job Applications', href: '/admin/applications', icon: Users2 },
    { label: 'Site Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-border-glass bg-white/70 backdrop-blur-xl flex flex-col justify-between h-screen sticky top-0 shrink-0 shadow-sm">
      <div>
        {/* Brand header */}
        <div className="p-5 border-b border-black/[0.06]">
          <Link href="/admin" className="flex flex-col gap-1">
            <AdimireLogo size="md" />
            <div className="text-[10px] font-mono text-text-muted font-medium pl-0.5">
              Operations Console
            </div>
          </Link>
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-180px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-brand-dark text-white font-semibold shadow-subtle-sm'
                    : 'text-text-muted hover:text-brand-dark hover:bg-black/[0.04]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-accent-orange' : ''}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom controls */}
      <div className="p-4 border-t border-slate-100 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-text-secondary hover:text-text-primary hover:bg-white transition-colors font-mono"
        >
          <span>Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-600 hover:bg-rose-50 transition-colors font-medium"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out Admin</span>
        </button>
      </div>
    </aside>
  );
}
