'use client';

import { useEffect, useRef, useState } from 'react';

export interface ScenePreferences {
  ready: boolean;
  canRenderWebGL: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isLowEnd: boolean;
  isTabHidden: boolean;
}

export function useScenePreferences(): ScenePreferences {
  const [prefs, setPrefs] = useState<ScenePreferences>({
    ready: false,
    canRenderWebGL: false,
    prefersReducedMotion: false,
    isMobile: false,
    isLowEnd: false,
    isTabHidden: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const reduced = motionQuery.matches;
      const mobile = window.innerWidth < 768;
      const navExt = navigator as Navigator & { deviceMemory?: number };
      const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
      const lowMem = typeof navExt.deviceMemory === 'number' && navExt.deviceMemory <= 4;
      const lowEnd = mobile || lowCores || lowMem;
      const tabHidden = document.visibilityState === 'hidden';

      let hasWebGL = false;
      if (!reduced) {
        try {
          const canvas = document.createElement('canvas');
          hasWebGL = Boolean(
            window.WebGLRenderingContext &&
              (canvas.getContext('webgl2') || canvas.getContext('webgl'))
          );
        } catch {
          hasWebGL = false;
        }
      }

      setPrefs({
        ready: true,
        canRenderWebGL: !reduced && hasWebGL,
        prefersReducedMotion: reduced,
        isMobile: mobile,
        isLowEnd: lowEnd,
        isTabHidden: tabHidden,
      });
    };

    evaluate();
    window.addEventListener('resize', evaluate);
    document.addEventListener('visibilitychange', evaluate);
    motionQuery.addEventListener?.('change', evaluate);

    return () => {
      window.removeEventListener('resize', evaluate);
      document.removeEventListener('visibilitychange', evaluate);
      motionQuery.removeEventListener?.('change', evaluate);
    };
  }, []);

  return prefs;
}

export function useScrollAndPointerRefs(enabled: boolean) {
  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const updatePointer = (e: PointerEvent) => {
      if (!enabled) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    if (enabled) {
      window.addEventListener('pointermove', updatePointer, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointermove', updatePointer);
    };
  }, [enabled]);

  return { scrollRef, pointerRef };
}
