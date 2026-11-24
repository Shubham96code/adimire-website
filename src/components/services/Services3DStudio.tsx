'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SceneStage3D from '@/components/three/SceneStage3D';
import type { ServiceSceneVariant } from '@/components/three/models/ServiceModels';
import { ArrowRight } from 'lucide-react';

const STUDIO_ITEMS: {
  id: ServiceSceneVariant;
  title: string;
  caption: string;
  href: string;
}[] = [
  {
    id: 'web',
    title: 'Web Development',
    caption: 'Floating 3D browser window, glass viewport, and interactive live telemetry UI.',
    href: '/services/web-development',
  },
  {
    id: 'mobile',
    title: 'App Development',
    caption: 'Realistic 3D smartphone chassis with orbiting layered mobile widget cards.',
    href: '/services/mobile-app-development',
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    caption: 'Animated dual-hemisphere 3D neural network brain with firing synaptic impulses.',
    href: '/services/ai-ml',
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    caption: 'Translucent glass cloud clusters streaming data beams into blade racks.',
    href: '/services/cloud-computing',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    caption: 'Transparent 3D faceted glass shield with hex wireframe and encryption rings.',
    href: '/technology',
  },
  {
    id: 'ux',
    title: 'UI/UX Design',
    caption: 'Frosted artboard with 3D Bezier curves, floating panels, and color swatches.',
    href: '/services/ui-ux-design',
  },
  {
    id: 'devops',
    title: 'DevOps CI/CD',
    caption: 'Continuous 3D figure-8 pipeline conduit with animated container deployment pods.',
    href: '/services/devops',
  },
  {
    id: 'database',
    title: 'Database Systems',
    caption: 'Rotating 3D crystal disk platters with live query nodes and replication spindle.',
    href: '/technology',
  },
  {
    id: 'saas',
    title: 'SaaS Platforms',
    caption: 'Multi-tenant cloud tower layers unified over a central API spindle.',
    href: '/services/saas-development',
  },
  {
    id: 'custom',
    title: 'Custom Software',
    caption: 'Interlocking modular compute matrix revealing a core execution nucleus.',
    href: '/services/custom-software',
  },
];

export default function Services3DStudio() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = STUDIO_ITEMS[selectedIdx];

  return (
    <section className="rounded-3xl bg-[#0A1628] text-white p-6 sm:p-10 border border-slate-800 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Interactive 3D Practice Studio
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">{active.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
              {active.caption}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {STUDIO_ITEMS.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all ${
                    isSelected
                      ? 'bg-[#2563EB] text-white border-sky-400 shadow-sm'
                      : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href={active.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0A1628] hover:bg-sky-300 text-xs font-semibold transition-colors"
            >
              <span>Inspect {active.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SceneStage3D
            scene={active.id}
            label={`3D Blueprint // ${active.title}`}
            sublabel="Drag to rotate"
            variant="dark"
            heightClass="h-[310px] sm:h-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
