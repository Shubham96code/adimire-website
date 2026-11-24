'use client';

import React, { useState } from 'react';
import SceneStage3D from '@/components/three/SceneStage3D';
import type { IndustrySceneVariant } from '@/components/three/models/IndustryModels';

const SECTORS: {
  id: IndustrySceneVariant;
  name: string;
  desc: string;
}[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    desc: 'Rotating bioluminescent DNA double helix paired with clinical telemetry workflows.',
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    desc: 'Digital field elevation terrain, Agri-IoT drone monitoring, and sensor beacons.',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    desc: 'Architectural 3D glass skyline and multi-tower inventory visualization.',
  },
  {
    id: 'finance',
    name: 'Finance',
    desc: 'Interactive 3D analytical bar dynamics and trajectory growth visualizations.',
  },
  {
    id: 'retail',
    name: 'Retail & Commerce',
    desc: 'Translucent shopping tote centerpiece paired with digital checkout flows.',
  },
  {
    id: 'education',
    name: 'Education',
    desc: 'Floating holographic open textbook and digital learning ecosystem.',
  },
];

export default function Industries3DShowcase() {
  const [active, setActive] = useState(0);
  const current = SECTORS[active];

  return (
    <section className="rounded-3xl bg-[#0A1628] text-white p-6 sm:p-10 border border-slate-800 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400 font-semibold">
              Domain 3D Explorer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">{current.name}</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
              {current.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SECTORS.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all ${
                  idx === active
                    ? 'bg-[#2563EB] text-white border-sky-400'
                    : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <SceneStage3D
            scene={current.id}
            label={`Sector 3D // ${current.name}`}
            sublabel="Drag to rotate"
            variant="dark"
            heightClass="h-[300px] sm:h-[350px]"
          />
        </div>
      </div>
    </section>
  );
}
