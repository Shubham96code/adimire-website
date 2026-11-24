'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { useWebGLCapability } from './useWebGLCapability';
import type { ThreeVariant } from '@/data/services-content';
import {
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Server,
  Layers,
  Palette,
  Code2,
} from 'lucide-react';

const ServiceIllustration3DInner = dynamic(
  () => import('./ServiceIllustration3DInner'),
  {
    ssr: false,
    loading: () => <ServiceStaticFallback variant="web" />,
  }
);

const ICON_MAP: Record<ThreeVariant, React.ComponentType<{ className?: string }>> = {
  web: Globe,
  mobile: Smartphone,
  ai: Cpu,
  cloud: Cloud,
  devops: Server,
  saas: Layers,
  ux: Palette,
  custom: Code2,
};

function ServiceStaticFallback({ variant }: { variant: ThreeVariant }) {
  const Icon = ICON_MAP[variant] || Code2;
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-28 h-28 rounded-3xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-sky-400 shadow-lg">
        <Icon className="w-12 h-12" />
      </div>
    </div>
  );
}

export default function ServiceIllustration3D({
  variant,
  className = '',
}: {
  variant: ThreeVariant;
  className?: string;
}) {
  const { isMobile } = useWebGLCapability(0);

  return (
    <div
      className={`relative rounded-3xl bg-[#0A1628] border border-slate-800 overflow-hidden shadow-lg ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(37,99,235,0.22), rgba(56,189,248,0.06) 50%, transparent 72%)',
        }}
      />
      <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-sky-200 pointer-events-none">
        Interactive 3D • Drag to inspect
      </div>
      <ThreeCanvasShell
        className="w-full h-full"
        minWidth={0}
        fallback={<ServiceStaticFallback variant={variant} />}
      >
        <ServiceIllustration3DInner variant={variant} isMobile={isMobile} />
      </ThreeCanvasShell>
    </div>
  );
}
