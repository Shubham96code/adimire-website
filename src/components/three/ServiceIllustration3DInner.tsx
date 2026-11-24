'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeVariant } from '@/data/services-content';

function SculptureMesh({ variant }: { variant: ThreeVariant }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = Math.sin(t * 0.6) * 0.14;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef}>
        {variant === 'web' && (
          <>
            <RoundedBox args={[2.3, 1.5, 0.14]} radius={0.12} smoothness={4}>
              <meshStandardMaterial color="#0A1628" roughness={0.3} metalness={0.5} />
            </RoundedBox>
            <RoundedBox args={[1.6, 0.9, 0.08]} position={[0.15, -0.05, 0.25]} radius={0.08}>
              <meshStandardMaterial color="#2563EB" emissive="#1D4ED8" emissiveIntensity={0.35} />
            </RoundedBox>
            <mesh position={[-0.75, 0.45, 0.28]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.7} />
            </mesh>
          </>
        )}

        {variant === 'mobile' && (
          <>
            <RoundedBox args={[1.15, 2.2, 0.16]} radius={0.14} smoothness={4}>
              <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.6} />
            </RoundedBox>
            <RoundedBox args={[0.92, 1.75, 0.06]} position={[0, 0, 0.1]} radius={0.08}>
              <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.3} />
            </RoundedBox>
            <RoundedBox args={[0.65, 0.45, 0.08]} position={[0.65, 0.35, 0.35]} radius={0.06}>
              <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.5} />
            </RoundedBox>
          </>
        )}

        {variant === 'ai' && (
          <>
            <mesh>
              <dodecahedronGeometry args={[0.95, 0]} />
              <meshStandardMaterial color="#2563EB" wireframe emissive="#3B82F6" emissiveIntensity={0.6} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.45, 24, 24]} />
              <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.65} />
            </mesh>
            {[0, 1, 2, 3].map((i) => {
              const ang = (i * Math.PI) / 2;
              return (
                <mesh key={i} position={[Math.cos(ang) * 1.35, Math.sin(ang) * 0.4, Math.sin(ang) * 1.1]}>
                  <sphereGeometry args={[0.14, 16, 16]} />
                  <meshStandardMaterial color="#60A5FA" emissive="#2563EB" emissiveIntensity={0.8} />
                </mesh>
              );
            })}
          </>
        )}

        {variant === 'cloud' && (
          <>
            <mesh position={[0, 0.25, 0]}>
              <sphereGeometry args={[0.62, 24, 24]} />
              <meshStandardMaterial color="#2563EB" roughness={0.2} metalness={0.4} />
            </mesh>
            <mesh position={[-0.68, -0.05, 0.1]}>
              <sphereGeometry args={[0.48, 24, 24]} />
              <meshStandardMaterial color="#3B82F6" roughness={0.25} />
            </mesh>
            <mesh position={[0.68, -0.05, -0.05]}>
              <sphereGeometry args={[0.48, 24, 24]} />
              <meshStandardMaterial color="#0EA5E9" roughness={0.25} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.65, 0]}>
              <torusGeometry args={[1.25, 0.03, 16, 60]} />
              <meshStandardMaterial color="#60A5FA" emissive="#2563EB" emissiveIntensity={0.5} />
            </mesh>
          </>
        )}

        {variant === 'devops' && (
          <>
            <mesh rotation={[Math.PI / 6, 0, 0]}>
              <torusGeometry args={[1.05, 0.12, 18, 60]} />
              <meshStandardMaterial color="#2563EB" roughness={0.3} metalness={0.55} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[0.8, 0.08, 16, 48]} />
              <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={0.45} />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.42, 0]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#60A5FA" emissiveIntensity={0.4} />
            </mesh>
          </>
        )}

        {variant === 'saas' && (
          <>
            {[-0.65, 0, 0.65].map((yPos, idx) => (
              <RoundedBox key={idx} args={[1.85 - idx * 0.18, 0.28, 1.35 - idx * 0.12]} position={[0, yPos, 0]} radius={0.07}>
                <meshStandardMaterial
                  color={idx === 1 ? '#2563EB' : idx === 2 ? '#0EA5E9' : '#1E293B'}
                  roughness={0.3}
                  metalness={0.45}
                />
              </RoundedBox>
            ))}
          </>
        )}

        {variant === 'ux' && (
          <>
            <mesh>
              <torusKnotGeometry args={[0.72, 0.22, 96, 20]} />
              <meshStandardMaterial color="#2563EB" roughness={0.18} metalness={0.65} />
            </mesh>
          </>
        )}

        {variant === 'custom' && (
          <>
            {[
              [-0.5, -0.5, 0],
              [0.5, -0.5, 0.2],
              [-0.4, 0.45, -0.2],
              [0.45, 0.5, 0.3],
            ].map((pos, idx) => (
              <RoundedBox key={idx} args={[0.7, 0.7, 0.7]} position={[pos[0], pos[1], pos[2]]} radius={0.1}>
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#1E293B' : '#2563EB'}
                  roughness={0.25}
                  metalness={0.55}
                />
              </RoundedBox>
            ))}
          </>
        )}
      </group>
    </Float>
  );
}

export default function ServiceIllustration3DInner({ variant }: { variant: ThreeVariant }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#FFFFFF" />
      <pointLight position={[-3, -2, 3]} intensity={1.2} color="#3B82F6" />
      <SculptureMesh variant={variant} />
    </Canvas>
  );
}
