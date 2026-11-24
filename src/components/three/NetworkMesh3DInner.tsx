'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import StudioLighting from './StudioLighting';

function NeuralLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseGroupRef = useRef<THREE.Group>(null);

  const nodes = useMemo<[number, number, number][]>(
    () => [
      [0, 0, 0],
      [1.65, 0.85, 0.35],
      [-1.55, 0.78, 0.55],
      [1.45, -0.88, -0.45],
      [-1.45, -0.82, -0.35],
      [0.12, 1.55, -0.68],
      [-0.08, -1.52, 0.62],
      [2.15, -0.08, 0.75],
      [-2.12, 0.12, -0.58],
    ],
    []
  );

  const edges = useMemo(
    () => [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
      [1, 5],
      [2, 5],
      [3, 6],
      [4, 6],
      [1, 7],
      [3, 7],
      [2, 8],
      [4, 8],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.22,
        0.04
      );
    }
    if (pulseGroupRef.current) {
      pulseGroupRef.current.children.forEach((pulse, pIdx) => {
        const idx = (Math.floor(t + pIdx * 4) + pIdx * 3) % edges.length;
        const frac = (t + pIdx * 0.35) % 1;
        const [aIdx, bIdx] = edges[idx];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        pulse.position.set(
          THREE.MathUtils.lerp(a[0], b[0], frac),
          THREE.MathUtils.lerp(a[1], b[1], frac),
          THREE.MathUtils.lerp(a[2], b[2], frac)
        );
      });
    }
  });

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Line
          key={i}
          points={[nodes[a], nodes[b]]}
          color={i % 2 === 0 ? '#38BDF8' : '#3B82F6'}
          lineWidth={1.35}
          transparent
          opacity={0.55}
        />
      ))}

      {nodes.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[idx === 0 ? 0.28 : 0.14, 18, 18]} />
            <meshPhysicalMaterial
              color={idx === 0 ? '#38BDF8' : '#60A5FA'}
              emissive="#2563EB"
              emissiveIntensity={idx === 0 ? 1.0 : 0.6}
              transparent
              opacity={0.85}
              clearcoat={1}
            />
          </mesh>
        </group>
      ))}

      {/* Concurrent Traveling Data Pulses */}
      <group ref={pulseGroupRef}>
        {[0, 1, 2].map((p) => (
          <mesh key={p}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshBasicMaterial color="#E0F2FE" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function NetworkMesh3DInner() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <StudioLighting variant="dark" />
      <NeuralLattice />
      <Sparkles count={24} scale={4.6} size={1.5} speed={0.25} opacity={0.4} color="#38BDF8" />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
