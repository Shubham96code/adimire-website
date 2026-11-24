'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { useWebGLCapability } from './useWebGLCapability';

const JellyfishSphereInner = dynamic(() => import('./JellyfishSphereInner'), {
  ssr: false,
  loading: () => <HeroJellyfishFallback />,
});

function HeroJellyfishFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-sky-400/35 bg-gradient-to-b from-blue-500/15 via-indigo-950/50 to-slate-950/70 shadow-[0_0_80px_-10px_rgba(56,189,248,0.45)] flex items-center justify-center overflow-hidden">
        {/* Stylized Bioluminescent Jellyfish SVG Fallback for Reduced Motion / Non-WebGL */}
        <svg
          viewBox="0 0 240 260"
          className="w-4/5 h-4/5 drop-shadow-[0_0_24px_rgba(56,189,248,0.7)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bellGrad" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="85%" stopColor="#1D4ED8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#312E81" stopOpacity="0.25" />
            </radialGradient>
            <linearGradient id="tentGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M45 112 C45 48, 195 48, 195 112 C180 122, 155 118, 140 124 C126 118, 114 118, 100 124 C85 118, 60 122, 45 112 Z"
            fill="url(#bellGrad)"
            stroke="#BAE6FD"
            strokeWidth="2"
          />
          {[72, 92, 108, 120, 132, 148, 168].map((x, idx) => (
            <path
              key={x}
              d={`M${x} 118 Q${x + (idx % 2 === 0 ? 12 : -12)} 165 ${x + (idx % 2 === 0 ? -8 : 10)} 230`}
              fill="none"
              stroke="url(#tentGrad)"
              strokeWidth={idx === 3 ? '3.5' : '2'}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Glass Specular Highlight Arc */}
        <div
          aria-hidden="true"
          className="absolute top-5 left-8 w-28 h-14 rounded-full bg-white/15 blur-md -rotate-25 pointer-events-none"
        />
      </div>
    </div>
  );
}

export default function HeroScene3D() {
  const { isMobile } = useWebGLCapability(0);

  return (
    <div className="relative w-full min-h-[400px] sm:min-h-[500px] lg:min-h-[580px] flex items-center justify-center">
      {/* Subtle Underwater Cyan/Cobalt Aura Behind Glass Sphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(56,189,248,0.22) 0%, rgba(37,99,235,0.12) 38%, transparent 68%)',
        }}
      />

      <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[570px]">
        <ThreeCanvasShell
          className="w-full h-full"
          minWidth={0}
          fallback={<HeroJellyfishFallback />}
        >
          <JellyfishSphereInner isMobile={isMobile} />
        </ThreeCanvasShell>
      </div>

      {/* Minimal Floating Interaction Cue */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white/5 border border-white/15 backdrop-blur-md text-[11px] font-mono text-sky-200/80 whitespace-nowrap">
        Drag to rotate 3D sphere • Move cursor to guide flow
      </div>
    </div>
  );
}
