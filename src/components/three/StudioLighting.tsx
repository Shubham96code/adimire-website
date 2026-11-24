'use client';

import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

interface StudioLightingProps {
  variant?: 'abyssal' | 'dark' | 'light';
}

export default function StudioLighting({ variant = 'dark' }: StudioLightingProps) {
  const isAbyssal = variant === 'abyssal';
  const isLight = variant === 'light';

  return (
    <>
      <ambientLight intensity={isAbyssal ? 0.35 : isLight ? 0.9 : 0.6} />

      <directionalLight
        position={[5, 6, 5]}
        intensity={isAbyssal ? 1.7 : 2.1}
        color="#FFFFFF"
      />
      <directionalLight
        position={[-5, 3, -3]}
        intensity={isAbyssal ? 1.5 : 1.2}
        color="#38BDF8"
      />
      <pointLight
        position={[-3, -2, 3]}
        intensity={isAbyssal ? 2.4 : 1.6}
        distance={14}
        color="#2563EB"
      />
      <pointLight
        position={[3, 2, -3]}
        intensity={isAbyssal ? 2.0 : 1.3}
        distance={14}
        color="#0EA5E9"
      />

      {/* Zero-CDN procedural HDR lightformer studio rig for crystal & metallic reflections */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          {/* Overhead specular softbox */}
          <Lightformer
            form="rect"
            intensity={isAbyssal ? 3.5 : 2.8}
            color="#FFFFFF"
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 4, 1]}
          />
          {/* Electric Blue key lightformer */}
          <Lightformer
            form="rect"
            intensity={isAbyssal ? 4.2 : 3.0}
            color="#2563EB"
            position={[-6, 1, 3]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 6, 1]}
          />
          {/* Cyan rim strip */}
          <Lightformer
            form="ring"
            intensity={isAbyssal ? 4.5 : 3.2}
            color="#38BDF8"
            position={[6, 2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={5}
          />
          {/* Deep navy bounce fill */}
          <Lightformer
            form="rect"
            intensity={isLight ? 1.8 : 0.9}
            color="#0A1628"
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[12, 12, 1]}
          />
        </group>
      </Environment>
    </>
  );
}
