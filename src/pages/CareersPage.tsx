import React, { useEffect, useState } from 'react';
import { Link } from '@/lib/navigation';
import { apiFetch } from '@/lib/api';
import { usePageMeta } from '@/lib/seo';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  Briefcase,
  MapPin,
  ArrowRight,
  Code2,
  Users2,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

export default function CareersPage() {
  usePageMeta(
    'Careers & Internships',
    'Explore open engineering, UI/UX design, cloud DevOps, and structured internship openings at Adimire Ent in Narhe, Pune.'
  );

  const [openings, setOpenings] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/careers')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted && Array.isArray(json?.careers)) {
          setOpenings(json.careers.filter((c: any) => c.isActive !== false));
        }
      })
      .catch(() => {
        // Ignore transient network errors
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Briefcase className="w-3.5 h-3.5 text-cyan-300" />
            <span>Careers at Adimire Ent • Narhe, Pune</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Build Clean Software{' '}
            <em className="font-serif italic font-normal text-cyan-300">With Us</em>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            We welcome thoughtful full-time engineers, product designers, and committed interns eager to work directly on real web, mobile, and cloud architectures.
          </p>
          <div>
            <Link
              href="/careers/apply"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] text-xs font-semibold transition-colors"
            >
              <span>Submit General / Role Application</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Culture Pillars (Accurate, non-inflated descriptions) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Code2,
              title: 'Clean Code Standards',
              desc: 'Work across TypeScript, Next.js, PostgreSQL, and structured peer reviews.',
            },
            {
              icon: Users2,
              title: 'Direct Mentorship',
              desc: 'Collaborate side-by-side with senior architects in small, focused product squads.',
            },
            {
              icon: BookOpen,
              title: 'Structured Internships',
              desc: 'Clear training milestones and real code review feedback. Future full-time offers depend strictly on performance and open roles.',
            },
            {
              icon: ShieldCheck,
              title: 'Pune Studio + Hybrid',
              desc: 'Based at Navale Icon, Narhe, Pune with collaborative hybrid schedules where applicable.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="peach-glass-card rounded-3xl h-full p-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-semibold text-white mb-1.5">{pillar.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Open Positions List */}
        <div className="space-y-8">
          <SectionHeading
            badge="Current Openings"
            title="Open Roles at"
            highlight="Adimire Ent"
            subtitle="Inspect full qualifications and submit your application with a PDF or DOCX resume."
          />

          <div className="space-y-4 max-w-4xl mx-auto">
            {openings.map((role) => (
              <div
                key={role.id}
                className="peach-glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                      {role.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/10 border border-white/15 text-slate-200">
                      {role.type.replace('_', ' ')}
                    </span>
                    {role.experience && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                        {role.experience}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {role.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-cyan-300" />
                    <span>{role.location}</span>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 max-w-xl">
                    {role.description}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:items-end gap-2">
                  <Link
                    href={`/careers/${role.slug}`}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#0A1628] group-hover:bg-cyan-100 transition-colors"
                  >
                    <span>View &amp; Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
