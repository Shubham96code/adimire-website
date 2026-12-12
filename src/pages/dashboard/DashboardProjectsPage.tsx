import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import {
  ArrowLeft,
  FolderGit2,
  CheckCircle2,
  Clock,
  FolderOpen,
  LifeBuoy,
} from 'lucide-react';

const STATUS_BADGE: Record<string, string> = {
  DISCOVERY: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  IN_PROGRESS: 'bg-sky-50 text-sky-700 border-sky-200',
  REVIEW: 'bg-amber-50 text-amber-700 border-amber-200',
  DELIVERED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ON_HOLD: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function DashboardProjectsPage() {
  usePageMeta('Project Tracking & Milestones — Client Portal | Adimire Ent');
  const [updates, setUpdates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/dashboard/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.updates)) {
          setUpdates(json.updates);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const grouped = new Map<string, any[]>();
  for (const item of updates) {
    const existing = grouped.get(item.projectName) || [];
    existing.push(item);
    grouped.set(item.projectName, existing);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-blue-600 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard Overview</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
            Project Tracking &amp; Milestones
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Real-time sprint status and completion percentage published by your Adimire engineering lead.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/dashboard/documents"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-300 text-xs font-semibold text-[#0A1628]"
          >
            <FolderOpen className="w-4 h-4 text-blue-600" />
            <span>Project Documents</span>
          </Link>
          <Link
            href="/dashboard/support"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold"
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Ask Support</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">
          Loading project milestones...
        </div>
      ) : grouped.size === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-3 shadow-sm">
          <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-[#0A1628]">No Active Projects Published</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Once an engagement kicks off, your project milestones and progress bar will track here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Array.from(grouped.entries()).map(([projectName, milestones]) => {
            const latest = milestones[0];
            const maxProgress = Math.max(...milestones.map((m) => m.progress));
            const progress = Math.min(100, Math.max(0, latest.progress || maxProgress));

            return (
              <div
                key={projectName}
                className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl font-bold text-[#0A1628]">{projectName}</h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                          STATUS_BADGE[latest.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {latest.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-mono">
                      Latest Milestone: {latest.milestone} • {milestones.length} recorded update
                      {milestones.length > 1 ? 's' : ''}
                    </p>
                  </div>

                  <div className="text-right min-w-[120px]">
                    <div className="text-2xl font-extrabold font-mono text-blue-600">
                      {progress}%
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase">
                      Completion
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Chronological Milestone History */}
                <div className="space-y-3">
                  {milestones.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold text-[#0A1628] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{m.milestone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono">
                          <span className="text-blue-700 font-semibold">{m.progress}%</span>
                          <span
                            className={`px-2 py-0.5 rounded-full border ${
                              STATUS_BADGE[m.status] || 'bg-white text-slate-600 border-slate-200'
                            }`}
                          >
                            {m.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{m.summary}</p>
                      <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5 pt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>
                          {new Date(m.updatedAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                        {m.updatedBy && <span>• by {m.updatedBy}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
