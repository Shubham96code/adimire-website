'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const LAYER_COLORS = ['#2563EB', '#0EA5E9', '#60A5FA', '#38BDF8', '#3B82F6', '#10B981'];

function StackOrbRings({ activeIndex }: { activeIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.3,
        0.04
      );
    }
  });

  return (
    <Float speed={1.3} floatIntensity={0.35}>
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={LAYER_COLORS[activeIndex % LAYER_COLORS.length]}
            emissiveIntensity={0.65}
          />
        </mesh>

        {LAYER_COLORS.map((color, idx) => {
          const isSelected = idx === activeIndex;
          const radius = 0.95 + idx * 0.22;
          return (
            <mesh
              key={idx}
              rotation={[idx * 0.45, idx * 0.35, idx * 0.2]}
            >
              <torusGeometry args={[radius, isSelected ? 0.045 : 0.018, 16, 72]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isSelected ? 0.95 : 0.25}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

export default function TechStackOrb3DInner({ activeIndex }: { activeIndex: number }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FFFFFF" />
      <pointLight position={[-4, -2, 3]} intensity={1.1} color="#2563EB" />
      <StackOrbRings activeIndex={activeIndex} />
    </Canvas>
  );
}
