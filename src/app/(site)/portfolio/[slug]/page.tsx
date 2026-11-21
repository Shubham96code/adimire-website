import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Award,
  ArrowRight,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
  });

  if (!project) return { title: 'Case Study Not Found | Adimire Ent' };

  return {
    title: `${project.title} | Adimire Ent Case Study`,
    description: project.description,
  };
}

export default async function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
  });

  if (!project) {
    notFound();
  }

  const results = parseJsonSafe<string[]>(project.results, []);
  const tech = parseJsonSafe<string[]>(project.techStack, []);

  const otherProjects = await prisma.project.findMany({
    where: { slug: { not: project.slug } },
    take: 3,
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary hover:text-accent-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Case Studies</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-peach text-accent-orange border border-orange-200">
              {project.industry}
            </span>
            <span className="text-xs font-mono text-text-secondary">{project.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-text-primary leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-sm font-mono text-text-secondary mb-6">
            Client Organization: <span className="text-text-primary font-semibold">{project.clientName}</span>
          </p>

          <p className="text-base sm:text-xl text-text-secondary leading-relaxed max-w-4xl">
            {project.description}
          </p>
        </div>

        {/* Challenge vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-rose-200/60 shadow-glass-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-rose-50 text-rose-600 shadow-sm">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">The Core Challenge</h3>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="glass-panel-heavy rounded-3xl p-8 sm:p-10 border border-emerald-200/60 shadow-glass-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">The Engineered Solution</h3>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Outcomes & Tech */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-7 glass-panel-heavy rounded-3xl p-8 sm:p-10 border border-white shadow-glass-md">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-accent-orange" />
              <h3 className="text-2xl font-bold text-text-primary">Measured Outcomes</h3>
            </div>
            <div className="space-y-4">
              {results.map((r, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-text-primary font-medium">{r}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-white shadow-glass-sm">
            <h4 className="text-lg font-bold text-text-primary mb-4">Technologies Employed</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl bg-white text-xs font-mono font-medium text-text-primary border border-slate-200 shadow-sm"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-100 text-xs text-text-secondary leading-relaxed shadow-sm">
              All infrastructure provisioned through automated CI/CD pipelines and monitored under continuous 24/7 SLA telemetry.
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-2">
              Ready to Achieve Similar Results?
            </h3>
            <p className="text-sm text-text-secondary">
              Consult with our principal architects on designing a next-generation platform for your business.
            </p>
          </div>
          <LeadForm initialService={`Inquiry based on case study: ${project.title}`} />
        </div>

        {/* Other Projects */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-text-primary">Explore Additional Studies</h4>
            <Link href="/portfolio" className="text-xs font-mono text-accent-orange hover:underline">
              All Case Studies →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProjects.map((op) => (
              <Link
                key={op.id}
                href={`/portfolio/${op.slug}`}
                className="glass-panel rounded-3xl p-6 border border-white hover:border-orange-200 transition-all flex flex-col justify-between glass-hover shadow-sm"
              >
                <div>
                  <span className="text-[10px] font-mono text-accent-orange uppercase mb-2 block font-semibold">
                    {op.industry}
                  </span>
                  <h5 className="font-bold text-text-primary text-base mb-1">{op.title}</h5>
                  <p className="text-xs text-text-secondary line-clamp-2">{op.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-accent-orange">
                  <span>Read Study</span>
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
