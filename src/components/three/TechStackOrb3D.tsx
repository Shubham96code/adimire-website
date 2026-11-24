'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { Layers } from 'lucide-react';

const TechStackOrb3DInner = dynamic(() => import('./TechStackOrb3DInner'), {
  ssr: false,
  loading: () => <OrbFallback />,
});

function OrbFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 rounded-full border-2 border-blue-400/40 flex items-center justify-center bg-blue-500/10 text-sky-400 mb-3">
        <Layers className="w-10 h-10" />
      </div>
      <span className="text-xs font-mono text-slate-300">
        6-Layer Full-Stack Architecture
      </span>
    </div>
  );
}

export default function TechStackOrb3D({
  activeIndex = 0,
  className = '',
}: {
  activeIndex?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-3xl bg-[#0A1628] border border-slate-800 overflow-hidden shadow-lg ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(37,99,235,0.2) 0%, transparent 72%)',
        }}
      />
      <ThreeCanvasShell className="w-full h-full" fallback={<OrbFallback />}>
        <TechStackOrb3DInner activeIndex={activeIndex} />
      </ThreeCanvasShell>
    </div>
  );
}
