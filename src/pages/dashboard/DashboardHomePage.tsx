import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { usePageMeta } from '@/lib/seo';
import {
  MessageSquare,
  FolderGit2,
  FolderOpen,
  LifeBuoy,
  ShieldAlert,
  ArrowRight,
  PlusCircle,
  UserCircle,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

const STATUS_BADGE: Record<string, string> = {
  NEW: 'bg-blue-50 text-blue-700 border-blue-200',
  CONTACTED: 'bg-amber-50 text-amber-700 border-amber-200',
  IN_DISCUSSION: 'bg-sky-50 text-sky-700 border-sky-200',
  PROPOSAL_SENT: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  WON: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  IN_PROGRESS: 'bg-sky-50 text-sky-700 border-sky-200',
  QUALIFIED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CLOSED: 'bg-slate-100 text-slate-600 border-slate-200',
  DISCOVERY: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  REVIEW: 'bg-amber-50 text-amber-700 border-amber-200',
  DELIVERED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ON_HOLD: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function DashboardHomePage() {
  usePageMeta('Client Portal | Adimire Ent');
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');

  const [state, setState] = useState<{
    loading: boolean;
    inquiries: any[];
    projectUpdates: any[];
    documentsCount: number;
    openTicketsCount: number;
  }>({
    loading: true,
    inquiries: [],
    projectUpdates: [],
    documentsCount: 0,
    openTicketsCount: 0,
  });

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/dashboard/overview')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!mounted || !json) return;
        setState({
          loading: false,
          inquiries: Array.isArray(json.inquiries) ? json.inquiries : [],
          projectUpdates: Array.isArray(json.projectUpdates) ? json.projectUpdates : [],
          documentsCount: Number(json.documentsCount) || 0,
          openTicketsCount: Number(json.openTicketsCount) || 0,
        });
      })
      .catch(() => {
        if (mounted) setState((s) => ({ ...s, loading: false }));
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!user) return null;

  const { inquiries, projectUpdates, documentsCount, openTicketsCount } = state;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            Client Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mt-1">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track submitted engineering inquiries, project milestones, documents, and support tickets.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Project Inquiry</span>
          </Link>
          <Link
            href="/dashboard/support"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-[#0A1628] text-xs font-semibold transition-all"
          >
            <LifeBuoy className="w-4 h-4 text-blue-600" />
            <span>Support Desk</span>
          </Link>
          <Link
            href="/dashboard/profile"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-[#0A1628] text-xs font-semibold transition-all"
          >
            <UserCircle className="w-4 h-4" />
            <span>Profile</span>
          </Link>
        </div>
      </div>

      {/* Role Error Notice if redirected from /admin */}
      {errorParam === 'forbidden' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <div className="font-semibold">Administrative Access Restricted</div>
            <p className="text-xs mt-0.5 text-amber-700">
              Your account currently holds the <span className="font-mono font-bold">{user.role}</span> role and is scoped to the Client Portal.
            </p>
          </div>
        </div>
      )}

      {/* Email Verification Notice */}
      {!user.emailVerified && (
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-blue-600" />
            <div>
              <div className="font-semibold">Email Verification Pending</div>
              <p className="text-xs text-blue-700 mt-0.5">
                Verification tokens are issued upon registration. Automated outbound emails require SMTP or Supabase Auth configuration.
              </p>
            </div>
          </div>
          <Link
            href="/verify-email"
            className="shrink-0 text-xs font-semibold text-blue-700 hover:underline"
          >
            Verification Details →
          </Link>
        </div>
      )}

      {/* Real Database Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Link
          href="/dashboard/inquiries"
          className="rounded-2xl bg-white border border-slate-200 hover:border-blue-300 p-5 shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono uppercase mb-2">
            <span>Submitted Inquiries</span>
            <MessageSquare className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-extrabold text-[#0A1628]">{inquiries.length}</div>
          <div className="text-xs text-slate-500 mt-1 truncate">For {user.email}</div>
        </Link>

        <Link
          href="/dashboard/projects"
          className="rounded-2xl bg-white border border-slate-200 hover:border-blue-300 p-5 shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono uppercase mb-2">
            <span>Project Updates</span>
            <FolderGit2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-[#0A1628]">{projectUpdates.length}</div>
          <div className="text-xs text-slate-500 mt-1">Engineering milestones</div>
        </Link>

        <Link
          href="/dashboard/documents"
          className="rounded-2xl bg-white border border-slate-200 hover:border-blue-300 p-5 shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono uppercase mb-2">
            <span>Documents Vault</span>
            <FolderOpen className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-3xl font-extrabold text-[#0A1628]">{documentsCount}</div>
          <div className="text-xs text-slate-500 mt-1">Proposals, specs &amp; files</div>
        </Link>

        <Link
          href="/dashboard/support"
          className="rounded-2xl bg-white border border-slate-200 hover:border-blue-300 p-5 shadow-sm transition-all"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono uppercase mb-2">
            <span>Open Support</span>
            <LifeBuoy className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-3xl font-extrabold text-[#0A1628]">{openTicketsCount}</div>
          <div className="text-xs text-slate-500 mt-1">Active support tickets</div>
        </Link>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Project Updates Column */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-[#0A1628]">Project Information &amp; Updates</h2>
              <p className="text-xs text-slate-500">Milestones published to your client workspace.</p>
            </div>
            <Link
              href="/dashboard/projects"
              className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Full Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {projectUpdates.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-8 text-center">
              <FolderGit2 className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <div className="text-sm font-semibold text-[#0A1628]">No Active Project Updates Yet</div>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Once an engineering engagement is initiated with Adimire Ent, delivery milestones and sprint notes published by an administrator will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {projectUpdates.slice(0, 4).map((pu) => (
                <div
                  key={pu.id}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-sm text-[#0A1628]">{pu.projectName}</div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                        STATUS_BADGE[pu.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {pu.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-blue-700 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Milestone: {pu.milestone}</span>
                    </span>
                    <span className="font-mono text-[#0A1628]">{pu.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all"
                      style={{ width: `${Math.min(100, Math.max(0, pu.progress))}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{pu.summary}</p>
                  <div className="text-[11px] font-mono text-slate-400 pt-1">
                    Updated{' '}
                    {new Date(pu.updatedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                    {pu.updatedBy ? ` • by ${pu.updatedBy}` : ''}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Inquiries Column */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#0A1628]">Recent Inquiries</h2>
            <Link
              href="/dashboard/inquiries"
              className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {inquiries.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center space-y-3">
              <div className="text-sm font-semibold text-[#0A1628]">No Inquiries Linked</div>
              <p className="text-xs text-slate-500">
                Submit a scope request via the contact form using {user.email} to track it here.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
              >
                Start an Inquiry <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.slice(0, 4).map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0A1628] truncate">{inq.service}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${
                        STATUS_BADGE[inq.status] || 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {inq.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{inq.message}</p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{inq.budget || 'Budget unspecified'}</span>
                    <span>
                      {new Date(inq.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
