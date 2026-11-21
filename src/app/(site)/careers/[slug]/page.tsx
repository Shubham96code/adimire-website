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
  Sparkles,
  Gift,
  Award,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const role = await prisma.careerOpening.findUnique({
    where: { slug: params.slug },
  });

  if (!role) return { title: 'Role Not Found | Adimire Ent' };

  return {
    title: `${role.title} | Careers at Adimire Ent`,
    description: role.description,
  };
}

export default async function CareerRolePage({ params }: { params: { slug: string } }) {
  const role = await prisma.careerOpening.findUnique({
    where: { slug: params.slug },
  });

  if (!role) {
    notFound();
  }

  const requirements = parseJsonSafe<string[]>(role.requirements, []);
  const responsibilities = parseJsonSafe<string[]>(role.responsibilities, []);
  const perks = parseJsonSafe<string[]>(role.perks, []);

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Openings</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
              {role.department}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 text-text-primary border border-slate-200">
              {role.type.replace('_', ' ')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary leading-tight mb-4">
            {role.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm font-mono text-text-secondary mb-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-accent-orange" />
              {role.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-accent-orange" />
              {role.experience}
            </span>
          </div>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-4xl">
            {role.description}
          </p>
        </div>

        {/* Responsibilities & Requirements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shadow-sm">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Key Responsibilities</h3>
            </div>
            <div className="space-y-3.5">
              {responsibilities.map((r, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  <span className="text-text-primary">{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-white shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-orange-50 text-accent-orange shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Ideal Qualifications</h3>
            </div>
            <div className="space-y-3.5">
              {requirements.map((req, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  <span className="text-text-primary">{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Perks */}
        {perks.length > 0 && (
          <div className="glass-panel-heavy rounded-3xl p-8 sm:p-10 border border-white shadow-glass-md mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-accent-peach text-accent-orange shadow-sm">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Perks & Compensation</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {perks.map((p, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white border border-slate-100 text-xs text-text-primary flex items-start gap-2 shadow-sm">
                  <Sparkles className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Application Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-2">
              Apply for {role.title}
            </h3>
            <p className="text-sm text-text-secondary">
              Submit your profile directly to our hiring team. We review all applications and respond within 3 business days.
            </p>
          </div>
          <CareerApplicationForm careerId={role.id} roleTitle={role.title} />
        </div>
      </div>
    </div>
  );
}
