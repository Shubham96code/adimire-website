import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '@/lib/navigation';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import CareerApplicationForm from '@/components/forms/CareerApplicationForm';
import {
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  MapPin,
  Clock,
  Award,
  Sparkles,
} from 'lucide-react';

export default function CareerRolePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [state, setState] = useState<{
    loading: boolean;
    notFound: boolean;
    role: any | null;
  }>({
    loading: true,
    notFound: false,
    role: null,
  });

  useEffect(() => {
    let mounted = true;
    setState({ loading: true, notFound: false, role: null });
    apiFetch(`/api/careers/slug/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!mounted) return;
        if (res.status === 404) {
          setState({ loading: false, notFound: true, role: null });
          return;
        }
        const json = await res.json();
        if (mounted && json?.career && json.career.isActive !== false) {
          setState({ loading: false, notFound: false, role: json.career });
        } else if (mounted) {
          setState({ loading: false, notFound: true, role: null });
        }
      })
      .catch(() => {
        if (mounted) {
          setState({ loading: false, notFound: true, role: null });
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const { role, loading, notFound } = state;

  usePageMeta(
    role ? `${role.title} — Careers` : 'Careers | Adimire Ent',
    role?.description
  );

  if (loading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-slate-300">
        Loading role details...
      </div>
    );
  }

  if (notFound || !role) {
    return <NotFoundPage embedded />;
  }

  const requirements = parseJsonSafe<string[]>(role.requirements, []);
  const responsibilities = parseJsonSafe<string[]>(role.responsibilities, []);
  const perks = parseJsonSafe<string[]>(role.perks, []);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Open Roles</span>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
              {role.department}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 border border-white/15 text-slate-100">
              {role.type.replace('_', ' ')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            {role.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm font-mono text-slate-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-300" />
              {role.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-cyan-300" />
              {role.experience}
            </span>
          </div>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl">
            {role.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="peach-glass-card rounded-3xl p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">Responsibilities</h2>
            </div>
            <div className="space-y-3">
              {responsibilities.map((r) => (
                <div key={r} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="peach-glass-card rounded-3xl p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">Qualifications</h2>
            </div>
            <div className="space-y-3">
              {requirements.map((req) => (
                <div key={req} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {perks.length > 0 && (
          <div className="peach-glass-card rounded-3xl p-8 space-y-5">
            <h2 className="text-xl font-semibold text-white">Program &amp; Workspace Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {perks.map((p) => (
                <div key={p} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-200 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Apply for{' '}
              <em className="font-serif italic font-normal text-cyan-300">{role.title}</em>
            </h2>
            <p className="text-sm text-slate-300">
              Upload your resume (.pdf, .doc, or .docx) or share your portfolio directly with our Pune hiring team.
            </p>
          </div>
          <CareerApplicationForm careerId={role.id} roleTitle={role.title} />
        </div>
      </div>
    </div>
  );
}
