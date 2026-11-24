import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import prisma from '@/lib/prisma';
import { parseJsonSafe } from '@/lib/utils';
import LeadForm from '@/components/forms/LeadForm';
import SceneStage3D from '@/components/three/SceneStage3D';
import { mapPortfolioToScene } from '@/components/three/scene-mapper';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Award,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
  });

  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — Portfolio`,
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

  const highlights = parseJsonSafe<string[]>(project.results, []);
  const tech = parseJsonSafe<string[]>(project.techStack, []);
  const screenshots = parseJsonSafe<string[]>(project.screenshots, []);

  const otherProjects = await prisma.project.findMany({
    where: { slug: { not: project.slug } },
    take: 3,
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                {project.projectType.replace(/_/g, ' ')}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 text-slate-700">
                Status: {project.status}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {project.industry} • {project.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A1628] leading-tight">
              {project.title}
            </h1>

            <p className="text-xs font-mono text-slate-500">
              Classification: <span className="text-[#0A1628] font-semibold">{project.clientName}</span>
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {project.description}
            </p>

            {project.liveUrl && (
              <div className="pt-2">
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1628] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors"
                >
                  <span>Open Related Demo / Blueprint</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Interactive 3D Blueprint + Screenshots Showcase */}
          <div className="lg:col-span-5 space-y-5">
            <SceneStage3D
              scene={mapPortfolioToScene(project.slug, project.industry, project.category)}
              label={`3D Blueprint // ${project.industry}`}
              sublabel="Drag to inspect"
              variant="dark"
              heightClass="h-[260px] sm:h-[290px]"
            />
            {(screenshots.length > 0 ? screenshots : ['/images/modern-architecture.webp']).map((shot, idx) => (
              <div
                key={shot + idx}
                className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100"
              >
                <Image
                  src={shot}
                  alt={`${project.title} preview ${idx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Challenge vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1628]">Core Problem Space</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-blue-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563EB]">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0A1628]">Engineered Solution</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Architectural Highlights & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-[#2563EB]" />
              <h2 className="text-xl font-bold text-[#0A1628]">Architectural Highlights</h2>
            </div>
            <div className="space-y-3">
              {highlights.map((h) => (
                <div key={h} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0A1628] text-white rounded-3xl p-8 space-y-5">
            <h2 className="text-lg font-bold">Technologies Employed</h2>
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs font-mono"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-white/10">
              This entry reflects verified capabilities implemented inside our codebase and prototype blueprints without fabricated external metrics.
            </p>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1628]">
              Interested in a Similar Architecture?
            </h2>
            <p className="text-sm text-slate-600">
              Adapt these proven patterns around your organization&apos;s workflows and security goals.
            </p>
          </div>
          <LeadForm initialService={project.category} source={`portfolio_${project.slug}`} />
        </div>

        {/* Other Studies */}
        <div className="pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#0A1628]">Additional Prototypes &amp; Reference Work</h3>
            <Link href="/portfolio" className="text-xs font-mono text-[#2563EB] hover:underline">
              All Portfolio Items →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProjects.map((op) => (
              <Link
                key={op.id}
                href={`/portfolio/${op.slug}`}
                className="editorial-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#2563EB] uppercase font-semibold block mb-1.5">
                    {op.projectType.replace(/_/g, ' ')}
                  </span>
                  <h4 className="font-bold text-[#0A1628] group-hover:text-[#2563EB] text-base mb-1.5">
                    {op.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{op.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                  <span>Inspect Details</span>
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
