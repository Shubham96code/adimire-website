'use client';

import React, { Component, ReactNode, useEffect, useRef, useState } from 'react';
import { useWebGLCapability } from './useWebGLCapability';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ThreeCanvasShellProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  minWidth?: number;
}

export default function ThreeCanvasShell({
  children,
  fallback,
  className = '',
  minWidth = 0,
}: ThreeCanvasShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ready, canRender3D } = useWebGLCapability(minWidth);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let exitTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (exitTimer) {
            clearTimeout(exitTimer);
            exitTimer = null;
          }
          setInView(true);
        } else {
          if (exitTimer) clearTimeout(exitTimer);
          exitTimer = setTimeout(() => {
            setInView(false);
          }, 300);
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(el);
    return () => {
      if (exitTimer) clearTimeout(exitTimer);
      observer.disconnect();
    };
  }, []);

  const showFallback = !ready || !canRender3D || !inView;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {showFallback ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>{children}</WebGLErrorBoundary>
      )}
    </div>
  );
}
