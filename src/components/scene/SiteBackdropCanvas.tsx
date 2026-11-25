'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useScenePreferences } from './useScenePreferences';

const SharedSceneInner = dynamic(() => import('./SharedSceneInner'), {
  ssr: false,
  loading: () => null,
});

export default function SiteBackdropCanvas() {
  const pathname = usePathname();
  const mode: 'home' | 'inner' = pathname === '/' ? 'home' : 'inner';
  const prefs = useScenePreferences();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Immediate Lightweight Poster Gradient Fallback (and static state for reduced-motion) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            mode === 'home'
              ? 'linear-gradient(180deg, #BDB4F2 0%, #DFC3F2 36%, #F6C5DF 58%, #344175 100%)'
              : 'radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.22), transparent 55%), radial-gradient(circle at 80% 75%, rgba(14, 165, 233, 0.16), transparent 50%), linear-gradient(180deg, #0A1628 0%, #050B16 100%)',
        }}
      />

      {prefs.ready && prefs.canRenderWebGL && (
        <div className="absolute inset-0 pointer-events-none">
          <SharedSceneInner
            mode={mode}
            isMobile={prefs.isMobile}
            isLowEnd={prefs.isLowEnd}
            isTabHidden={prefs.isTabHidden}
            prefersReducedMotion={prefs.prefersReducedMotion}
          />
        </div>
      )}
    </div>
  );
}
