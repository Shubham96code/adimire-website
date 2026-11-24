'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import type { ThreeVariant } from '@/data/services-content';
import StudioLighting from './StudioLighting';
import { ServiceModelMesh } from './models/ServiceModels';

export default function ServiceIllustration3DInner({
  variant,
  isMobile = false,
}: {
  variant: ThreeVariant;
  isMobile?: boolean;
}) {
  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      camera={{ position: [0, 0.25, 4.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <StudioLighting variant="dark" />
      <ServiceModelMesh variant={variant} />
      <Sparkles
        count={isMobile ? 12 : 24}
        scale={4.2}
        size={1.4}
        speed={0.25}
        opacity={0.4}
        color="#38BDF8"
      />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
