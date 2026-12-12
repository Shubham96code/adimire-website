import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { usePageMeta } from '@/lib/seo';
import { ArrowLeft, PlusCircle, MessageSquare, Clock } from 'lucide-react';

const STATUS_BADGE: Record<string, string> = {
  NEW: 'bg-blue-50 text-blue-700 border-blue-200',
  CONTACTED: 'bg-amber-50 text-amber-700 border-amber-200',
  IN_DISCUSSION: 'bg-sky-50 text-sky-700 border-sky-200',
  PROPOSAL_SENT: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  WON: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  IN_PROGRESS: 'bg-sky-50 text-sky-700 border-sky-200',
  QUALIFIED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CLOSED: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function DashboardInquiriesPage() {
  usePageMeta('My Inquiries — Client Portal | Adimire Ent');
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/dashboard/inquiries')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.inquiries)) {
          setInquiries(json.inquiries);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!user) return null;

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
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">My Inquiries</h1>
          <p className="text-sm text-slate-600 mt-1">
            All project scope requests associated with <span className="font-mono">{user.email}</span>.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A1628] hover:bg-blue-600 text-white text-xs font-semibold transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit New Inquiry</span>
        </Link>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-mono text-slate-500">
          Loading inquiries...
        </div>
      ) : inquiries.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center space-y-4 shadow-sm">
          <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-[#0A1628]">No Inquiries Recorded Yet</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            You have not submitted any project inquiries while signed in or under {user.email}.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A1628] text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Scope a Project</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-[#0A1628]">{inq.service}</h2>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${
                        STATUS_BADGE[inq.status] || 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-3 font-mono">
                    <span>Ref: {String(inq.id).slice(0, 8)}</span>
                    {inq.company && <span>• {inq.company}</span>}
                    {inq.budget && <span>• Budget: {inq.budget}</span>}
                  </div>
                </div>

                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {new Date(inq.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {inq.message}
              </div>

              {Array.isArray(inq.activities) && inq.activities.length > 0 && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Status Timeline
                  </div>
                  {inq.activities.map((act: any) => (
                    <div
                      key={act.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs py-1 border-b last:border-b-0 border-slate-200/70"
                    >
                      <div>
                        <span className="font-semibold text-[#0A1628]">{act.action}</span>
                        {act.notes && <span className="text-slate-600"> — {act.notes}</span>}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">
                        {new Date(act.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
