'use client';

import React, { useState, useEffect } from 'react';
import {
  Users2,
  Mail,
  Phone,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Briefcase,
} from 'lucide-react';
import { formatDate, formatRelativeTime } from '@/lib/utils';

interface JobApplication {
  id: string;
  careerId: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string | null;
  resumeText: string | null;
  coverLetter: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
  career?: {
    title: string;
    department: string;
  };
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      if (res.ok) setApplications(data.applications || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-glass">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Job Applications & Candidates</h1>
          <p className="text-xs text-text-secondary mt-1 font-mono">
            Review submissions for engineering, UI/UX design, and internship roles.
          </p>
        </div>

        <button
          onClick={fetchApplications}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold glass-button text-text-primary"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-text-secondary">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-accent-orange" />
          <span className="font-mono text-xs">Loading candidate applications...</span>
        </div>
      ) : applications.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white shadow-sm">
          <Users2 className="w-10 h-10 text-text-secondary mx-auto mb-3 opacity-40" />
          <h3 className="text-base font-bold text-text-primary mb-1">No candidate applications yet</h3>
          <p className="text-xs text-text-secondary">New submissions from the Careers portal will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="glass-panel-heavy rounded-3xl p-6 border border-white space-y-4 shadow-glass-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-text-primary text-base">{app.fullName}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-accent-peach text-accent-orange font-semibold border border-orange-200">
                      {app.status}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-text-secondary mt-0.5">
                    Applying for: <span className="text-text-primary font-semibold">{app.career?.title || 'Open Role'}</span> ({app.career?.department})
                  </div>
                </div>

                <div className="text-xs font-mono text-text-secondary">
                  Submitted {formatRelativeTime(app.createdAt)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-text-secondary">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-accent-orange" />
                  <a href={`mailto:${app.email}`} className="text-text-primary hover:underline">{app.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{app.phone}</span>
                </div>
                {app.portfolioUrl && (
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-3.5 h-3.5 text-accent-orange" />
                    <a href={app.portfolioUrl} target="_blank" rel="noreferrer" className="text-accent-orange hover:underline truncate">
                      {app.portfolioUrl}
                    </a>
                  </div>
                )}
              </div>

              {app.resumeText && (
                <div className="p-3.5 rounded-2xl bg-white border border-slate-100 text-xs text-text-secondary font-mono shadow-sm">
                  <span className="font-semibold text-text-primary block mb-1">Resume / Background:</span>
                  <p className="whitespace-pre-wrap">{app.resumeText}</p>
                </div>
              )}

              {app.coverLetter && (
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-text-secondary">
                  <span className="font-semibold text-text-primary block mb-1">Candidate Note:</span>
                  <p className="italic">&ldquo;{app.coverLetter}&rdquo;</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
