import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import SceneStage3D from '@/components/three/SceneStage3D';
import TiltCard3D from '@/components/ui/TiltCard3D';
import {
  Briefcase,
  MapPin,
  ArrowRight,
  Code2,
  Users2,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'Careers & Internships',
  description:
    'Explore open engineering, UI/UX design, cloud DevOps, and structured internship openings at Adimire Ent in Narhe, Pune.',
};

export const revalidate = 60;

export default async function CareersPage() {
  const openings = await prisma.careerOpening.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Careers at Adimire Ent • Narhe, Pune</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A1628] tracking-tight leading-tight">
              Build Clean Software With Us
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              We welcome thoughtful full-time engineers, product designers, and committed interns eager to work directly on real web, mobile, interactive 3D, and cloud architectures.
            </p>
            <div>
              <Link
                href="/careers/apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1628] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
              >
                <span>Submit General / Role Application</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SceneStage3D
              scene="workspace"
              label="Collaborative Engineering Workspace 3D"
              sublabel="Narhe, Pune • Drag to rotate"
              variant="dark"
              heightClass="h-[310px] sm:h-[360px]"
            />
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
              <TiltCard3D key={pillar.title} className="rounded-3xl">
                <div className="editorial-card h-full p-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-bold text-[#0A1628] mb-1.5">{pillar.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              </TiltCard3D>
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
                className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                      {role.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-100 text-slate-700">
                      {role.type.replace('_', ' ')}
                    </span>
                    {role.experience && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-100 text-slate-600">
                        {role.experience}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#0A1628] group-hover:text-[#2563EB] transition-colors">
                    {role.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{role.location}</span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 max-w-xl">
                    {role.description}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:items-end gap-2">
                  <Link
                    href={`/careers/${role.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#0A1628] text-white group-hover:bg-[#2563EB] transition-colors"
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
