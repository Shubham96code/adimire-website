'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

function NeuralLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo<[number, number, number][]>(
    () => [
      [0, 0, 0],
      [1.6, 0.9, 0.3],
      [-1.5, 0.8, 0.5],
      [1.4, -0.9, -0.4],
      [-1.4, -0.8, -0.3],
      [0.1, 1.5, -0.7],
      [0.0, -1.5, 0.6],
      [2.1, -0.1, 0.8],
      [-2.1, 0.1, -0.6],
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
        state.pointer.y * 0.25,
        0.04
      );
    }
    if (pulseRef.current) {
      const idx = Math.floor(t) % edges.length;
      const frac = t - Math.floor(t);
      const [aIdx, bIdx] = edges[idx];
      const a = nodes[aIdx];
      const b = nodes[bIdx];
      pulseRef.current.position.set(
        THREE.MathUtils.lerp(a[0], b[0], frac),
        THREE.MathUtils.lerp(a[1], b[1], frac),
        THREE.MathUtils.lerp(a[2], b[2], frac)
      );
    }
  });

  return (
    <group ref={groupRef}>
      {edges.map(([a, b], i) => (
        <Line
          key={i}
          points={[nodes[a], nodes[b]]}
          color="#3B82F6"
          lineWidth={1.2}
          transparent
          opacity={0.45}
        />
      ))}

      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx === 0 ? 0.22 : 0.12, 16, 16]} />
          <meshStandardMaterial
            color={idx === 0 ? '#0EA5E9' : '#60A5FA'}
            emissive="#2563EB"
            emissiveIntensity={idx === 0 ? 0.9 : 0.55}
          />
        </mesh>
      ))}

      {/* Traveling data signal packet */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

export default function NetworkMesh3DInner() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 3]} intensity={1.4} color="#FFFFFF" />
      <pointLight position={[-3, -2, 2]} intensity={1.2} color="#2563EB" />
      <NeuralLattice />
    </Canvas>
  );
}
