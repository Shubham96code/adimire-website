'use client';

import { useState, useEffect } from 'react';

export interface WebGLCapability {
  ready: boolean;
  canRender3D: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

export function useWebGLCapability(minWidth = 0): WebGLCapability {
  const [state, setState] = useState<WebGLCapability>({
    ready: false,
    canRender3D: false,
    prefersReducedMotion: false,
    isMobile: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compute = () => {
      const reduced = motionQuery.matches;
      const mobile = window.innerWidth < 768;
      const meetsMinWidth = minWidth <= 0 ? true : window.innerWidth >= minWidth;
      let hasWebGL = false;

      if (!reduced && meetsMinWidth) {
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

      setState({
        ready: true,
        canRender3D: !reduced && meetsMinWidth && hasWebGL,
        prefersReducedMotion: reduced,
        isMobile: mobile,
      });
    };

    compute();
    window.addEventListener('resize', compute);
    motionQuery.addEventListener?.('change', compute);
    return () => {
      window.removeEventListener('resize', compute);
      motionQuery.removeEventListener?.('change', compute);
    };
  }, [minWidth]);

  return state;
}
