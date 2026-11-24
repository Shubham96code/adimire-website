import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import CareerApplicationForm from '../[slug]/CareerApplicationForm';
import { ArrowLeft, Briefcase } from 'lucide-react';

export const metadata = {
  title: 'Apply Online — Careers at Adimire Ent',
  description:
    'Submit your resume and portfolio directly to the Adimire Ent engineering and design hiring team.',
};

export const revalidate = 60;

export default async function CareersApplyPage({
  searchParams,
}: {
  searchParams?: { role?: string };
}) {
  const openings = await prisma.careerOpening.findMany({
    where: { isActive: true },
    select: {
      id: true,
      slug: true,
      title: true,
      department: true,
      type: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  const preselected = searchParams?.role
    ? openings.find((o) => o.slug === searchParams.role)
    : undefined;

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Careers</span>
          </Link>
        </div>

        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-mono font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Direct Candidate Submission</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A1628]">
            Apply to Join Adimire Ent
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Choose an active opening below and attach your PDF or Word resume. Internship applicants are evaluated fairly on skills and project work without misleading placement guarantees.
          </p>
        </div>

        <CareerApplicationForm
          careerId={preselected?.id}
          availableRoles={openings}
        />
      </div>
    </div>
  );
}
