import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { DynamicIcon } from '@/lib/icons';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import SceneStage3D from '@/components/three/SceneStage3D';
import { mapIndustryToScene } from '@/components/three/scene-mapper';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Sparkles,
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
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Industries</span>
          </Link>
        </div>

        {/* Hero Section with Domain 3D Model */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold tracking-wide mb-4 shadow-sm">
              <DynamicIcon name={industry.icon} className="w-4 h-4" />
              <span>Vertical Domain Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A1628] leading-tight mb-4">
              {industry.name}
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-blue-600 max-w-3xl mb-6">
              {industry.headline}
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl">
              {industry.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <SceneStage3D
              scene={mapIndustryToScene(industry.slug)}
              label={`${industry.name} 3D`}
              sublabel="Drag to inspect"
              variant="dark"
              heightClass="h-[310px] sm:h-[360px]"
            />
          </div>
        </div>

        {/* Stats Row */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((s, idx) => (
              <div key={idx} className="glass-panel-heavy rounded-3xl p-6 border border-white text-center shadow-glass-sm">
                <div className="text-3xl sm:text-4xl font-mono font-bold text-text-primary mb-1">
                  {s.value}
                </div>
                <div className="text-xs text-text-secondary">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Challenges vs Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Industry Challenges */}
          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-rose-200/60 shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-rose-50 text-rose-600 shadow-sm">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Traditional Sector Roadblocks</h3>
            </div>
            <div className="space-y-4">
              {challenges.map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0" />
                  <span className="text-text-primary">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Adimire Solutions */}
          <div className="glass-panel-heavy rounded-3xl p-8 sm:p-10 border border-emerald-200/60 shadow-glass-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">The Adimire Architecture</h3>
            </div>
            <div className="space-y-4">
              {solutions.map((s, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-text-primary font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="rounded-3xl bg-white p-8 sm:p-12 border border-slate-200 mb-20 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-[#0A1628]">Engineering Focus Areas</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {keyBenefits.map((kb, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="text-xs font-mono text-blue-600 mb-2 font-semibold">Focus 0{idx + 1}</div>
                <div className="text-sm font-semibold text-[#0A1628] leading-relaxed">{kb}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628] mb-2">
              Discuss Your {industry.name} Architecture
            </h3>
            <p className="text-sm text-slate-600">
              Scope a custom engineering roadmap tailored to your operational and regulatory workflows.
            </p>
          </div>
          <LeadForm initialService="Custom Software Engineering" />
        </div>

        {/* Other Industries */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-[#0A1628]">Explore Other Sectors</h4>
            <Link href="/industries" className="text-xs font-mono text-blue-600 hover:underline">
              All Industries →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherIndustries.map((oi) => (
              <Link
                key={oi.id}
                href={`/industries/${oi.slug}`}
                className="rounded-3xl bg-white p-6 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <DynamicIcon name={oi.icon} className="w-5 h-5" />
                  </div>
                  <h5 className="font-bold text-[#0A1628] text-base mb-1">{oi.name}</h5>
                  <p className="text-xs text-slate-600 line-clamp-2">{oi.headline}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-blue-600">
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
