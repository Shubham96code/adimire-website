'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { useWebGLCapability } from './useWebGLCapability';
import type { AnySceneVariant } from './SceneStage3DInner';
import {
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Shield,
  Palette,
  Workflow,
  Database,
  Layers,
  Code2,
  HeartPulse,
  Sprout,
  Building2,
  TrendingUp,
  ShoppingBag,
  GraduationCap,
  Sparkles,
  Laptop,
  BookOpen,
  MessageSquare,
} from 'lucide-react';

const SceneStage3DInner = dynamic(() => import('./SceneStage3DInner'), {
  ssr: false,
  loading: () => <StageLoadingFallback />,
});

const ICON_MAP: Record<AnySceneVariant, React.ComponentType<{ className?: string }>> = {
  web: Globe,
  mobile: Smartphone,
  ai: Cpu,
  cloud: Cloud,
  cybersecurity: Shield,
  ux: Palette,
  devops: Workflow,
  database: Database,
  saas: Layers,
  custom: Code2,
  healthcare: HeartPulse,
  agriculture: Sprout,
  'real-estate': Building2,
  finance: TrendingUp,
  retail: ShoppingBag,
  education: GraduationCap,
  solutions: Layers,
  globe: Globe,
  vision: Sparkles,
  mockups: Laptop,
  workspace: Laptop,
  'insights-hub': BookOpen,
  'contact-sphere': MessageSquare,
};

function StageLoadingFallback({
  scene = 'web',
  isLight = false,
}: {
  scene?: AnySceneVariant;
  isLight?: boolean;
}) {
  const Icon = ICON_MAP[scene] || Sparkles;
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div
        className={`w-28 h-28 rounded-3xl flex items-center justify-center border shadow-lg ${
          isLight
            ? 'bg-blue-50 border-blue-200 text-[#2563EB]'
            : 'bg-blue-500/15 border-blue-400/30 text-sky-400'
        }`}
      >
        <Icon className="w-11 h-11" />
      </div>
    </div>
  );
}

export interface SceneStage3DProps {
  scene: AnySceneVariant;
  label?: string;
  sublabel?: string;
  variant?: 'abyssal' | 'dark' | 'light';
  className?: string;
  heightClass?: string;
  scrollProgress?: number;
  frameless?: boolean;
}

export default function SceneStage3D({
  scene,
  label,
  sublabel,
  variant = 'dark',
  className = '',
  heightClass = 'h-[320px] sm:h-[360px]',
  scrollProgress = 0.5,
  frameless = false,
}: SceneStage3DProps) {
  const { isMobile } = useWebGLCapability(0);
  const isLight = variant === 'light';

  return (
    <div
      className={`relative overflow-hidden ${
        frameless
          ? ''
          : isLight
            ? 'rounded-3xl bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0F9FF] border border-blue-200/70 shadow-subtle-md'
            : 'rounded-3xl bg-[#0A1628] border border-slate-800 shadow-xl'
      } ${heightClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 45%, rgba(37,99,235,0.12), transparent 65%)'
            : 'radial-gradient(circle at 50% 45%, rgba(56,189,248,0.18), rgba(37,99,235,0.06) 52%, transparent 74%)',
        }}
      />

      {label && (
        <div
          className={`absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none`}
        >
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold backdrop-blur-md border ${
              isLight
                ? 'bg-white/85 text-[#0A1628] border-slate-200'
                : 'bg-white/10 text-sky-200 border-white/15'
            }`}
          >
            {label}
          </span>
          {sublabel && (
            <span
              className={`hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-mono backdrop-blur-md ${
                isLight
                  ? 'bg-blue-50 text-[#2563EB] border border-blue-200'
                  : 'bg-blue-500/15 text-sky-300 border border-blue-400/25'
              }`}
            >
              {sublabel}
            </span>
          )}
        </div>
      )}

      <div className="relative w-full h-full">
        <ThreeCanvasShell
          className="w-full h-full"
          minWidth={0}
          fallback={<StageLoadingFallback scene={scene} isLight={isLight} />}
        >
          <SceneStage3DInner
            scene={scene}
            variant={variant}
            isMobile={isMobile}
            scrollProgress={scrollProgress}
          />
        </ThreeCanvasShell>
      </div>
    </div>
  );
}
