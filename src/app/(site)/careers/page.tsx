import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import SectionHeading from '@/components/ui/SectionHeading';
import { parseJsonSafe } from '@/lib/utils';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Zap,
  GraduationCap,
  Heart,
  Laptop,
} from 'lucide-react';

export const metadata = {
  title: 'Careers & Internships — Adimire Ent',
  description:
    'Join Adimire Ent. Explore open engineering, UI/UX design, and internship opportunities shaping next-generation digital platforms.',
};

export const revalidate = 60;

export default async function CareersPage() {
  const openings = await prisma.careerOpening.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-peach border border-orange-200 text-accent-orange text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
            <Briefcase className="w-3.5 h-3.5 text-accent-orange" />
            <span>Join Our Engineering & Design Team</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-brand-dark leading-tight">
            Build Intelligent Solutions with{' '}
            <span className="bg-gradient-to-r from-accent-orange via-accent-amber to-amber-500 bg-clip-text text-transparent">
              Adimire Ent.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            We are looking for thoughtful engineers, interface designers, and ambitious interns who take pride in writing elegant code and building seamless user experiences.
          </p>
        </div>

        {/* Culture & Perks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            {
              icon: Laptop,
              title: 'Apple Hardware Setup',
              desc: 'Top-tier M-series MacBook Pro workstations with high-res external studio displays.',
            },
            {
              icon: Zap,
              title: 'Autonomy & Ownership',
              desc: 'Direct project ownership, zero bureaucracy, and engineering-led decision making.',
            },
            {
              icon: Heart,
              title: 'Health & Wellness',
              desc: 'Comprehensive health coverage for you and your family, plus wellness reimbursements.',
            },
            {
              icon: GraduationCap,
              title: 'Continuous Learning',
              desc: 'Annual education stipend for books, conferences, specialized certifications, and courses.',
            },
          ].map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div
                key={i}
                className="editorial-card p-6 bg-white border border-black/[0.06] shadow-subtle-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-peach text-accent-orange flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-brand-dark mb-1">{perk.title}</h4>
                <p className="text-xs text-text-muted leading-relaxed">{perk.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Open Positions List */}
        <div className="mb-20">
          <SectionHeading
            badge="Current Openings"
            title="Explore Open Roles at"
            highlight="Adimire Ent"
            subtitle="Looking for curious problem-solvers across engineering, design, and product strategy."
          />

          <div className="space-y-4 max-w-4xl mx-auto">
            {openings.map((role) => {
              const requirements = parseJsonSafe<string[]>(role.requirements, []);

              return (
                <div
                  key={role.id}
                  className="editorial-card p-6 sm:p-8 bg-white border border-black/[0.06] shadow-subtle-sm hover:border-accent-orange/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
                        {role.department}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                        {role.type}
                      </span>
                      {role.experience && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-background border border-black/[0.06] text-text-muted">
                          {role.experience}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-brand-dark group-hover:text-accent-orange transition-colors">
                      {role.title}
                    </h3>

                    <div className="flex items-center gap-4 text-xs text-text-muted font-mono">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-accent-orange" />
                        {role.location}
                      </span>
                    </div>

                    <p className="text-xs text-text-muted line-clamp-2 max-w-xl">
                      {role.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/careers/${role.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-brand-dark text-white group-hover:bg-accent-orange transition-all shadow-sm"
                    >
                      Apply Now
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
