import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.slug },
  });

  if (!industry) return { title: 'Industry Not Found | Adimire Ent' };

  return {
    title: `${industry.name} Digital Solutions | Adimire Ent`,
    description: industry.headline,
  };
}

export default async function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.slug },
  });

  if (!industry) {
    notFound();
  }

  const challenges = parseJsonSafe<string[]>(industry.challenges, []);
  const solutions = parseJsonSafe<string[]>(industry.solutions, []);
  const keyBenefits = parseJsonSafe<string[]>(industry.keyBenefits, []);
  const stats = parseJsonSafe<{ label: string; value: string }[]>(industry.stats, []);

  const otherIndustries = await prisma.industry.findMany({
    where: { slug: { not: industry.slug } },
    take: 3,
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Industries</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold tracking-wide mb-4">
            <DynamicIcon name={industry.icon} className="w-4 h-4 text-cyan-300" />
            <span>Vertical Domain Solutions</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-light text-white leading-tight mb-4">
            {industry.name}
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-cyan-200 max-w-3xl mb-6">
            {industry.headline}
          </p>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl">
            {industry.description}
          </p>
        </div>

        {/* Stats Row */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((s, idx) => (
              <div key={idx} className="peach-glass rounded-3xl p-6 text-center">
                <div className="text-3xl sm:text-4xl font-mono font-bold text-cyan-300 mb-1">
                  {s.value}
                </div>
                <div className="text-xs text-slate-300">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Challenges vs Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="peach-glass-card rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-rose-400/15 border border-rose-400/30 text-rose-300">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">Traditional Sector Roadblocks</h2>
            </div>
            <div className="space-y-4">
              {challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-rose-400 mt-2 shrink-0" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="peach-glass-card rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-300">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-white">The Adimire Architecture</h2>
            </div>
            <div className="space-y-4">
              {solutions.map((s, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  <span className="font-medium text-white">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="peach-glass-card rounded-3xl p-8 sm:p-12 mb-20">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-cyan-300" />
            <h2 className="text-2xl font-light text-white">Engineering Focus Areas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {keyBenefits.map((kb, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs font-mono text-cyan-300 mb-2 font-semibold">Focus 0{idx + 1}</div>
                <div className="text-sm font-semibold text-white leading-relaxed">{kb}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-light text-white mb-2">
              Discuss Your{' '}
              <em className="font-serif italic font-normal text-cyan-300">{industry.name}</em>{' '}
              Architecture
            </h2>
            <p className="text-sm text-slate-300">
              Scope a custom engineering roadmap tailored to your operational and regulatory workflows.
            </p>
          </div>
          <LeadForm initialService="Custom Software Engineering" />
        </div>

        {/* Other Industries */}
        <div className="pt-12 border-t border-white/15">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold text-white">Explore Other Sectors</h3>
            <Link
              href="/industries"
              className="text-xs font-mono text-cyan-300 hover:underline min-h-[44px] inline-flex items-center"
            >
              All Industries →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherIndustries.map((oi) => (
              <Link
                key={oi.id}
                href={`/industries/${oi.slug}`}
                className="peach-glass-card rounded-3xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-4">
                    <DynamicIcon name={oi.icon} className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-cyan-300 text-base mb-1 transition-colors">
                    {oi.name}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2">{oi.headline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-1 text-xs font-semibold text-cyan-300 min-h-[44px]">
                  <span>View Sector</span>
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
