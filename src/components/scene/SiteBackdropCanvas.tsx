'use client';

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { usePathname } from '@/lib/navigation';
import { useScenePreferences } from './useScenePreferences';

const SharedSceneInner = lazy(() => import('./SharedSceneInner'));

export default function SiteBackdropCanvas() {
  const pathname = usePathname();
  const mode: 'home' | 'inner' = pathname === '/' ? 'home' : 'inner';
  const prefs = useScenePreferences();
  const [pastHero, setPastHero] = useState(false);
  const [mountWebGL, setMountWebGL] = useState(false);

  useEffect(() => {
    if (mode !== 'home') {
      setPastHero(false);
      return;
    }

    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.45);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  useEffect(() => {
    if (!prefs.ready || !prefs.canRenderWebGL) {
      setMountWebGL(false);
      return;
    }

    let cancelled = false;
    const activate = () => {
      if (!cancelled) setMountWebGL(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(activate, { timeout: 400 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(activate, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [prefs.ready, prefs.canRenderWebGL]);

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

      {/* Deep navy overlay guarantees WCAG AA contrast on white-text Sections 2-5 under reduced motion / no-WebGL */}
      {mode === 'home' && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            pastHero ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(180deg, #0A1628 0%, #060E1F 55%, #041826 100%)',
          }}
        />
      )}

      {mountWebGL && prefs.canRenderWebGL && (
        <div className="absolute inset-0 pointer-events-none">
          <Suspense fallback={null}>
            <SharedSceneInner
              mode={mode}
              isMobile={prefs.isMobile}
              isLowEnd={prefs.isLowEnd}
              isTabHidden={prefs.isTabHidden}
              prefersReducedMotion={prefs.prefersReducedMotion}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
