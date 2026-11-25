'use client';

import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import SceneBackdropShader from './SceneBackdropShader';
import HeroSculpture from './HeroSculpture';
import AmbientBubbles from './AmbientBubbles';
import { useScrollAndPointerRefs } from './useScenePreferences';

interface SharedSceneInnerProps {
  mode: 'home' | 'inner';
  isMobile: boolean;
  isLowEnd: boolean;
  isTabHidden: boolean;
  prefersReducedMotion: boolean;
}

function FrameScheduler({ paused }: { paused: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (paused) return;
    let rafId = 0;
    let active = true;

    const tick = () => {
      if (!active) return;
      invalidate();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, [invalidate, paused]);

  return null;
}

export default function SharedSceneInner({
  mode,
  isMobile,
  isLowEnd,
  isTabHidden,
  prefersReducedMotion,
}: SharedSceneInnerProps) {
  const { scrollRef, pointerRef } = useScrollAndPointerRefs(!prefersReducedMotion);

  return (
    <Canvas
      frameloop="demand"
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="pointer-events-none"
      style={{ pointerEvents: 'none' }}
    >
      <FrameScheduler paused={isTabHidden || prefersReducedMotion} />

      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={1.9} color="#FFFFFF" />
      <directionalLight position={[-5, 3, -3]} intensity={1.3} color="#38BDF8" />
      <pointLight position={[2, -2, 3]} intensity={1.6} color="#F472B6" />

      {/* Local Procedural Studio HDRI Reflections (zero external HDR fetch) */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#FFFFFF"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FBCFE8"
          position={[-5, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={3.2}
          color="#38BDF8"
          position={[5, -1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={5}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#1E3A8A"
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[12, 12, 1]}
        />
      </Environment>

      {/* Scroll Cross-Fading Atmospheric Background */}
      <SceneBackdropShader
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        mode={mode}
      />

      {/* Single Stylized Iridescent Hero Object (Home Page Only) */}
      {mode === 'home' && (
        <HeroSculpture
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          isLowEnd={isLowEnd}
        />
      )}

      {/* Floating Glass Bubbles & Light Dust */}
      <AmbientBubbles
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        isLowEnd={isLowEnd}
        isMobile={isMobile}
        mode={mode}
      />
    </Canvas>
  );
}
