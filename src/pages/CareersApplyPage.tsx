import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import CareerApplicationForm from '@/components/forms/CareerApplicationForm';
import { ArrowLeft, Briefcase } from 'lucide-react';

export default function CareersApplyPage() {
  usePageMeta(
    'Apply Online — Careers at Adimire Ent',
    'Submit your resume and portfolio directly to the Adimire Ent engineering and design hiring team.'
  );

  const searchParams = useSearchParams();
  const roleParam = searchParams.get('role');
  const [openings, setOpenings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/careers')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.careers)) {
          setOpenings(json.careers.filter((o: any) => o.isActive !== false));
        }
      })
      .catch(() => {
        // Ignore transient network errors
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const preselected = roleParam
    ? openings.find((o) => o.slug === roleParam)
    : undefined;

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Careers</span>
          </Link>
        </div>

        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Briefcase className="w-3.5 h-3.5 text-cyan-300" />
            <span>Direct Candidate Submission</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
            Apply to Join{' '}
            <em className="font-serif italic font-normal text-cyan-300">Adimire Ent</em>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Choose an active opening below and attach your PDF or Word resume. Internship applicants are evaluated fairly on skills and project work without misleading placement guarantees.
          </p>
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs font-mono text-slate-300">
            Loading active openings...
          </div>
        ) : (
          <CareerApplicationForm
            key={preselected?.id || 'default'}
            careerId={preselected?.id}
            availableRoles={openings}
          />
        )}
      </div>
    </div>
  );
}
