import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { parseJsonSafe } from '@/lib/utils';
import CareerApplicationForm from './CareerApplicationForm';
import {
  ArrowLeft,
  CheckCircle2,
  Briefcase,
  MapPin,
  Clock,
  Award,
  Sparkles,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const role = await prisma.careerOpening.findUnique({
    where: { slug: params.slug },
  });
  if (!role) return { title: 'Role Not Found' };
  return {
    title: `${role.title} — Careers`,
    description: role.description,
  };
}

export default async function CareerRolePage({ params }: { params: { slug: string } }) {
  const role = await prisma.careerOpening.findUnique({
    where: { slug: params.slug },
  });

  if (!role || !role.isActive) {
    notFound();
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
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Open Roles</span>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
              {role.department}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 text-[#0A1628]">
              {role.type.replace('_', ' ')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A1628] leading-tight">
            {role.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm font-mono text-slate-600">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#2563EB]" />
              {role.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#2563EB]" />
              {role.experience}
            </span>
          </div>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl">
            {role.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB]">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1628]">Responsibilities</h2>
            </div>
            <div className="space-y-3">
              {responsibilities.map((r) => (
                <div key={r} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB]">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1628]">Qualifications</h2>
            </div>
            <div className="space-y-3">
              {requirements.map((req) => (
                <div key={req} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {perks.length > 0 && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-xl font-bold text-[#0A1628]">Program &amp; Workspace Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {perks.map((p) => (
                <div key={p} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
              Apply for {role.title}
            </h2>
            <p className="text-sm text-slate-600">
              Upload your resume (.pdf, .doc, or .docx) or share your portfolio directly with our Pune hiring team.
            </p>
          </div>
          <CareerApplicationForm careerId={role.id} roleTitle={role.title} />
        </div>
      </div>
    </div>
  );
}
