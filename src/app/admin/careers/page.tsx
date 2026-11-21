import React from 'react';
import prisma from '@/lib/prisma';
import { Briefcase, MapPin, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 0;

export default async function AdminCareersPage() {
  const roles = await prisma.careerOpening.findMany({
    include: {
      _count: {
        select: { applications: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-dark">Careers & Job Openings CMS</h1>
          <p className="text-xs text-text-muted mt-1 font-mono">
            Active roles, department listings, and direct link to candidate applications.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-brand-dark text-white hover:bg-accent-orange transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            <span>View All Applications</span>
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        {roles.map((role) => (
          <div
            key={role.id}
            className="editorial-card p-6 bg-white border border-black/[0.06] shadow-subtle-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
                  {role.department}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                  {role.type}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                  {role.experience}
                </span>
              </div>

              <h3 className="text-xl font-bold text-brand-dark">{role.title}</h3>

              <div className="flex items-center gap-4 text-xs text-text-muted font-mono">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent-orange" />
                  {role.location}
                </span>
                <span>•</span>
                <span className="text-brand-dark font-semibold">
                  {role._count.applications} Applicants
                </span>
              </div>

              <p className="text-xs text-text-muted line-clamp-2 max-w-2xl">
                {role.description}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <Link
                href="/admin/applications"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-background hover:bg-accent-peach border border-black/[0.08] hover:border-orange-200 text-brand-dark transition-all"
              >
                Review Candidates ({role._count.applications})
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
