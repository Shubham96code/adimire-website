import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '@/lib/navigation';
import AppImage from '@/components/ui/AppImage';
import NotFoundPage from '@/pages/NotFoundPage';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Award,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export default function PortfolioDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [state, setState] = useState<{
    loading: boolean;
    notFound: boolean;
    project: any | null;
    otherProjects: any[];
  }>({
    loading: true,
    notFound: false,
    project: null,
    otherProjects: [],
  });

  useEffect(() => {
    let mounted = true;
    setState((s) => ({ ...s, loading: true, notFound: false }));
    apiFetch(`/api/portfolio/slug/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!mounted) return;
        if (res.status === 404) {
          setState({ loading: false, notFound: true, project: null, otherProjects: [] });
          return;
        }
        const json = await res.json();
        if (mounted && json?.project) {
          setState({
            loading: false,
            notFound: false,
            project: json.project,
            otherProjects: Array.isArray(json.otherProjects) ? json.otherProjects : [],
          });
        } else if (mounted) {
          setState({ loading: false, notFound: true, project: null, otherProjects: [] });
        }
      })
      .catch(() => {
        if (mounted) {
          setState({ loading: false, notFound: true, project: null, otherProjects: [] });
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug]);

  const { project, otherProjects, loading, notFound } = state;

  usePageMeta(
    project ? `${project.title} — Portfolio` : 'Project Details | Adimire Ent',
    project?.description
  );

  if (loading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-slate-300">
        Loading portfolio architecture...
      </div>
    );
  }

  if (notFound || !project) {
    return <NotFoundPage embedded />;
  }

  const highlights = parseJsonSafe<string[]>(project.results, []);
  const tech = parseJsonSafe<string[]>(project.techStack, []);
  const screenshots = parseJsonSafe<string[]>(project.screenshots, []);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                {project.projectType.replace(/_/g, ' ')}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 border border-white/15 text-slate-200">
                Status: {project.status}
              </span>
              <span className="text-xs font-mono text-slate-300">
                {project.industry} • {project.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-light text-white leading-tight">
              {project.title}
            </h1>

            <p className="text-xs font-mono text-slate-300">
              Classification: <span className="text-cyan-300 font-semibold">{project.clientName}</span>
            </p>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {project.liveUrl && (
              <div className="pt-2">
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs font-semibold transition-colors"
                >
                  <span>Open Related Demo / Blueprint</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Screenshots Showcase */}
          <div className="lg:col-span-5 space-y-5">
            {(screenshots.length > 0 ? screenshots : ['/images/modern-architecture.webp']).map((shot, idx) => (
              <div
                key={shot + idx}
                className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_-14px_rgba(2,8,23,0.85)] bg-[#040B18]"
              >
                <AppImage
                  src={shot}
                  alt={`${project.title} preview ${idx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Challenge vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="peach-glass-card rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-rose-400/15 border border-rose-400/30 text-rose-300">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">Core Problem Space</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="peach-glass-card rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">Engineered Solution</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architectural Highlights & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 peach-glass-card rounded-3xl p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-cyan-300" />
              <h2 className="text-xl font-semibold text-white">Architectural Highlights</h2>
            </div>
            <div className="space-y-3">
              {highlights.map((h) => (
                <div key={h} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 peach-glass-card rounded-3xl p-8 space-y-5">
            <h2 className="text-lg font-semibold text-white">Technologies Employed</h2>
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-slate-100"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-white/15">
              This entry reflects verified capabilities implemented inside our codebase and prototype blueprints without fabricated external metrics.
            </p>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Interested in a Similar{' '}
              <em className="font-serif italic font-normal text-cyan-300">Architecture</em>?
            </h2>
            <p className="text-sm text-slate-300">
              Adapt these proven patterns around your organization&apos;s workflows and security goals.
            </p>
          </div>
          <LeadForm initialService={project.category} source={`portfolio_${project.slug}`} />
        </div>

        {/* Other Studies */}
        <div className="pt-10 border-t border-white/15 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Additional Prototypes &amp; Reference Work</h3>
            <Link
              href="/portfolio"
              className="text-xs font-mono text-cyan-300 hover:underline min-h-[44px] inline-flex items-center"
            >
              All Portfolio Items →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProjects.map((op) => (
              <Link
                key={op.id}
                href={`/portfolio/${op.slug}`}
                className="peach-glass-card rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono text-cyan-300 uppercase font-semibold block mb-1.5">
                    {op.projectType.replace(/_/g, ' ')}
                  </span>
                  <h4 className="font-semibold text-white group-hover:text-cyan-300 text-base mb-1.5">
                    {op.title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2">{op.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1 text-xs font-semibold text-cyan-300 min-h-[44px]">
                  <span>Inspect Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
