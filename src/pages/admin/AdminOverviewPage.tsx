import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { usePageMeta } from '@/lib/seo';
import {
  Users,
  MessageSquare,
  FileText,
  FolderKanban,
  Briefcase,
  Cpu,
  ShieldAlert,
  ArrowRight,
  Clock,
  Activity,
  LifeBuoy,
  FolderOpen,
  Calendar,
  MessageSquareQuote,
  Image as ImageIcon,
  FileEdit,
  Settings,
} from 'lucide-react';

export default function AdminOverviewPage() {
  usePageMeta('Admin Operations Console | Adimire Ent');
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');

  const [state, setState] = useState<{
    loading: boolean;
    stats: {
      usersCount: number;
      leadsCount: number;
      newLeadsCount: number;
      servicesCount: number;
      portfolioCount: number;
      blogsCount: number;
      careersCount: number;
      applicationsCount: number;
      openTicketsCount: number;
      documentsCount: number;
      demosCount?: number;
      testimonialsCount?: number;
      mediaCount?: number;
    };
    recentLeads: any[];
    recentLogs: any[];
  }>({
    loading: true,
    stats: {
      usersCount: 0,
      leadsCount: 0,
      newLeadsCount: 0,
      servicesCount: 0,
      portfolioCount: 0,
      blogsCount: 0,
      careersCount: 0,
      applicationsCount: 0,
      openTicketsCount: 0,
      documentsCount: 0,
      demosCount: 0,
      testimonialsCount: 0,
      mediaCount: 0,
    },
    recentLeads: [],
    recentLogs: [],
  });

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/admin/overview')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && json?.stats) {
          setState({
            loading: false,
            stats: json.stats,
            recentLeads: Array.isArray(json.recentLeads) ? json.recentLeads : [],
            recentLogs: Array.isArray(json.recentLogs) ? json.recentLogs : [],
          });
        } else if (mounted) {
          setState((s) => ({ ...s, loading: false }));
        }
      })
      .catch(() => {
        if (mounted) setState((s) => ({ ...s, loading: false }));
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!user) return null;

  const isAdmin = user.role === 'ADMIN';
  const { stats, recentLeads, recentLogs } = state;

  const cards = [
    {
      label: 'Published Services',
      value: stats.servicesCount,
      sub: 'Core engineering offerings',
      href: '/admin/services',
      icon: Cpu,
      show: true,
    },
    {
      label: 'Portfolio Entries',
      value: stats.portfolioCount,
      sub: 'Audited case prototypes',
      href: '/admin/portfolio',
      icon: FolderKanban,
      show: true,
    },
    {
      label: 'Insights Articles',
      value: stats.blogsCount,
      sub: 'Published & draft guides',
      href: '/admin/content',
      icon: FileText,
      show: true,
    },
    {
      label: 'Project Inquiries',
      value: stats.leadsCount,
      sub: `${stats.newLeadsCount} awaiting initial review`,
      href: '/admin/inquiries',
      icon: MessageSquare,
      show: isAdmin,
    },
    {
      label: 'Registered Users',
      value: stats.usersCount,
      sub: 'Admin, Editor & Client accounts',
      href: '/admin/users',
      icon: Users,
      show: isAdmin,
    },
    {
      label: 'Careers & Applicants',
      value: stats.applicationsCount,
      sub: `Across ${stats.careersCount} active openings`,
      href: '/admin/applications',
      icon: Briefcase,
      show: isAdmin,
    },
    {
      label: 'Open Support Tickets',
      value: stats.openTicketsCount,
      sub: 'Client technical & billing queue',
      href: '/admin/support',
      icon: LifeBuoy,
      show: isAdmin,
    },
    {
      label: 'Client Documents',
      value: stats.documentsCount,
      sub: 'Shared portal deliverables & specs',
      href: '/admin/users#documents-vault',
      icon: FolderOpen,
      show: isAdmin,
    },
    {
      label: 'Demo Requests',
      value: stats.demosCount ?? 0,
      sub: 'Scheduled architecture briefings',
      href: '/admin/demos',
      icon: Calendar,
      show: isAdmin,
    },
    {
      label: 'Client Testimonials',
      value: stats.testimonialsCount ?? 0,
      sub: 'Published & draft social proof',
      href: '/admin/testimonials',
      icon: MessageSquareQuote,
      show: true,
    },
    {
      label: 'Media Library',
      value: stats.mediaCount ?? 0,
      sub: 'Uploaded assets stored in MongoDB',
      href: '/admin/media',
      icon: ImageIcon,
      show: true,
    },
  ].filter((c) => c.show);

  const quickActions = [
    { label: 'Homepage & About', href: '/admin/pages', icon: FileEdit, show: true },
    { label: 'Services CMS', href: '/admin/services', icon: Cpu, show: true },
    { label: 'Portfolio CMS', href: '/admin/portfolio', icon: FolderKanban, show: true },
    { label: 'Blogs & Insights', href: '/admin/content', icon: FileText, show: true },
    { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote, show: true },
    { label: 'Media Library', href: '/admin/media', icon: ImageIcon, show: true },
    { label: 'Careers & Jobs', href: '/admin/careers', icon: Briefcase, show: isAdmin },
    { label: 'SEO & Site Settings', href: '/admin/settings', icon: Settings, show: isAdmin },
  ].filter((a) => a.show);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Role-Enforced Operations Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            {isAdmin ? 'Administrator Command Center' : 'Editorial Content Workspace'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Signed in as <span className="font-semibold text-[#0A1628]">{user.email}</span> ({user.role}). All records shown reflect live database state.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/content"
            className="px-4 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
          >
            Manage Insights
          </Link>
          {isAdmin && (
            <Link
              href="/admin/users"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-[#0A1628] text-xs font-semibold transition-all"
            >
              Manage Users & RBAC
            </Link>
          )}
        </div>
      </div>

      {errorParam === 'admin_only' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <div className="font-semibold">Administrator Permission Required</div>
            <p className="text-xs mt-0.5 text-amber-700">
              Editor accounts can manage articles, portfolio items, services, products, and industries, but user accounts, inquiries, careers, and system settings are restricted to ADMIN.
            </p>
          </div>
        </div>
      )}

      {/* Database Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-blue-300 p-6 shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    {card.label}
                  </span>
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-[#0A1628] font-mono">
                  {card.value}
                </div>
                <div className="text-xs text-slate-500 mt-1">{card.sub}</div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>Open Module</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Management Actions */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#0A1628]">Quick Management Actions</h2>
          <span className="text-[11px] font-mono text-slate-400">Direct CMS shortcuts</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628] hover:text-blue-700 transition-all"
              >
                <Icon className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="truncate">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Admin Live Operations Feed */}
      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#0A1628]">Recent Project Inquiries</h2>
              <Link href="/admin/inquiries" className="text-xs font-semibold text-blue-600 hover:underline">
                Manage All →
              </Link>
            </div>

            {recentLeads.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No inquiries stored in database yet.
              </div>
            ) : (
              <div className="space-y-3">
                {recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0A1628]">
                        {lead.fullName}
                        {lead.company ? ` • ${lead.company}` : ''}
                      </div>
                      <div className="text-xs text-slate-600">
                        {lead.service} {lead.budget ? `(${lead.budget})` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        {lead.status}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {new Date(lead.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-blue-600" />
              <h2 className="text-base font-bold text-[#0A1628]">Server Audit Trail</h2>
            </div>

            {recentLogs.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No audit events logged yet.
              </div>
            ) : (
              <div className="space-y-3">
                {recentLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#0A1628]">{log.action}</span>
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(log.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <div className="text-slate-600 truncate">
                      {log.entity} • by {log.performedBy || 'system'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
