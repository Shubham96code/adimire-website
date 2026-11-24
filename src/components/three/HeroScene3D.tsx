'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { Cloud, Cpu, Database, Lock, Server, ShieldCheck } from 'lucide-react';

const HeroScene3DInner = dynamic(() => import('./HeroScene3DInner'), {
  ssr: false,
  loading: () => <HeroStaticFallback />,
});

function HeroStaticFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <div className="w-56 h-56 rounded-full border border-blue-400/30 bg-[#0A1628]/80 flex items-center justify-center relative shadow-2xl">
        <div className="w-40 h-40 rounded-full border border-sky-400/30 flex items-center justify-center">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] flex items-center justify-center text-white shadow-lg">
            <Cpu className="w-10 h-10" />
          </div>
        </div>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-[#0A1628] text-[10px] font-mono font-semibold shadow-sm border border-slate-200 flex items-center gap-1">
          <Cloud className="w-3 h-3 text-[#2563EB]" /> Cloud Native
        </div>
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-[#0A1628] text-[10px] font-mono font-semibold shadow-sm border border-slate-200 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-[#2563EB]" /> Server RBAC
        </div>
      </div>
    </div>
  );
}

export default function HeroScene3D() {
  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] max-w-[600px] mx-auto rounded-3xl bg-[#0A1628] border border-slate-800/80 shadow-[0_28px_60px_-15px_rgba(10,22,40,0.38)] overflow-hidden">
      {/* Subtle architectural radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(37,99,235,0.22) 0%, rgba(14,165,233,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#050B14]/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
          <span className="ml-2 text-[11px] font-mono text-slate-300">
            adimire.architecture // 3d-topology
          </span>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/15 text-sky-300 border border-blue-400/25">
          Interactive WebGL
        </span>
      </div>

      {/* 3D Canvas */}
      <div className="relative w-full h-[calc(100%-88px)]">
        <ThreeCanvasShell
          className="w-full h-full"
          fallback={<HeroStaticFallback />}
        >
          <HeroScene3DInner />
        </ThreeCanvasShell>
      </div>

      {/* Footer legend (honest architecture capabilities) */}
      <div className="relative z-10 px-5 py-3 border-t border-white/10 bg-[#050B14]/70 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <Server className="w-3.5 h-3.5 text-sky-400" /> Next.js + Node.js
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-blue-400" /> PostgreSQL &amp; Prisma
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-emerald-400" /> RBAC + RLS
        </span>
      </div>
    </div>
  );
}
