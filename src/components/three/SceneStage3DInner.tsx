'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import StudioLighting from './StudioLighting';
import {
  ServiceModelMesh,
  type ServiceSceneVariant,
} from './models/ServiceModels';
import {
  IndustryModelMesh,
  type IndustrySceneVariant,
} from './models/IndustryModels';
import {
  PageSceneModelMesh,
  type PageSceneVariant,
} from './models/PageSceneModels';

export type AnySceneVariant =
  | ServiceSceneVariant
  | IndustrySceneVariant
  | PageSceneVariant;

const SERVICE_KEYS = new Set<string>([
  'web',
  'mobile',
  'ai',
  'cloud',
  'cybersecurity',
  'ux',
  'devops',
  'database',
  'saas',
  'custom',
]);

const INDUSTRY_KEYS = new Set<string>([
  'healthcare',
  'agriculture',
  'real-estate',
  'finance',
  'retail',
  'education',
  'solutions',
]);

export interface SceneStage3DInnerProps {
  scene: AnySceneVariant;
  variant?: 'abyssal' | 'dark' | 'light';
  isMobile?: boolean;
  scrollProgress?: number;
  enableRotate?: boolean;
}

export default function SceneStage3DInner({
  scene,
  variant = 'dark',
  isMobile = false,
  scrollProgress = 0.5,
  enableRotate = true,
}: SceneStage3DInnerProps) {
  const isService = SERVICE_KEYS.has(scene);
  const isIndustry = INDUSTRY_KEYS.has(scene);

  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      camera={{ position: [0, 0.2, 4.7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <StudioLighting variant={variant} />

      {isService ? (
        <ServiceModelMesh variant={scene as ServiceSceneVariant} />
      ) : isIndustry ? (
        <IndustryModelMesh variant={scene as IndustrySceneVariant} />
      ) : (
        <PageSceneModelMesh
          variant={scene as PageSceneVariant}
          scrollProgress={scrollProgress}
        />
      )}

      <Sparkles
        count={isMobile ? 12 : 26}
        scale={4.5}
        size={1.4}
        speed={0.25}
        opacity={0.4}
        color="#38BDF8"
      />

      {enableRotate && (
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      )}
    </Canvas>
  );
}
