'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalCore() {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Group>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const satelliteCoords = useMemo(
    () => [
      [2.15, 0.55, 0.4],
      [-2.1, -0.45, 0.6],
      [0.8, 1.85, -0.9],
      [-1.0, -1.75, -0.8],
      [1.45, -1.35, 1.05],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        state.pointer.y * 0.35,
        0.05
      );
      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        -state.pointer.x * 0.25,
        0.05
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.1;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.25;
      innerRingRef.current.rotation.z = -t * 0.12;
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={coreRef}>
          {/* Inner Deep Navy Solid Sphere */}
          <mesh>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color="#0A1628"
              roughness={0.28}
              metalness={0.65}
            />
          </mesh>

          {/* Outer Electric Blue Architectural Lattice */}
          <mesh>
            <icosahedronGeometry args={[1.38, 1]} />
            <meshStandardMaterial
              color="#3B82F6"
              wireframe
              emissive="#2563EB"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>

        {/* Orbital Topology Rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.05, 0.018, 16, 90]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#2563EB"
            emissiveIntensity={0.6}
          />
        </mesh>

        <mesh ref={innerRingRef} rotation={[Math.PI / 2.4, 0.5, 0]}>
          <torusGeometry args={[1.72, 0.014, 16, 72]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#0EA5E9"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Microservice / Cloud Nodes */}
        <group ref={satellitesRef}>
          {satelliteCoords.map((pos, i) => (
            <group key={i} position={[pos[0], pos[1], pos[2]]}>
              <mesh>
                <octahedronGeometry args={[0.14, 0]} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? '#60A5FA' : '#38BDF8'}
                  emissive={i % 2 === 0 ? '#2563EB' : '#0EA5E9'}
                  emissiveIntensity={0.7}
                  roughness={0.2}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      <Sparkles
        count={42}
        scale={5.2}
        size={1.8}
        speed={0.3}
        opacity={0.45}
        color="#60A5FA"
      />
    </group>
  );
}

export default function HeroScene3DInner() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#FFFFFF" />
      <pointLight position={[-4, -3, 3]} intensity={1.4} color="#3B82F6" />
      <pointLight position={[3, -2, -3]} intensity={1.0} color="#0EA5E9" />
      <ArchitecturalCore />
    </Canvas>
  );
}
