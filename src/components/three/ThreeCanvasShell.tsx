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
  minWidth = 768,
}: ThreeCanvasShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ready, canRender3D } = useWebGLCapability(minWidth);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {!ready || !canRender3D || !inView ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>{children}</WebGLErrorBoundary>
      )}
    </div>
  );
}
