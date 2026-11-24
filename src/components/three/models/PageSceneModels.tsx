'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export type PageSceneVariant =
  | 'globe'
  | 'vision'
  | 'mockups'
  | 'workspace'
  | 'insights-hub'
  | 'contact-sphere';

function DigitalGlobeModel() {
  const satsRef = useRef<THREE.Group>(null);
  const hubs = useMemo<[number, number, number][]>(
    () => [
      [0.95, 0.42, 0.85],   // Pune HQ anchor
      [-1.05, 0.65, 0.45],
      [0.15, 1.25, -0.38],
      [0.85, -0.78, -0.68],
      [-0.75, -0.82, 0.72],
    ],
    []
  );

  const arcs = useMemo(() => {
    const curves: THREE.Vector3[][] = [];
    for (let i = 1; i < hubs.length; i++) {
      const a = new THREE.Vector3(...hubs[0]);
      const b = new THREE.Vector3(...hubs[i]);
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(1.75);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      curves.push(curve.getPoints(28));
    }
    return curves;
  }, [hubs]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (satsRef.current) {
      satsRef.current.rotation.y = t * 0.55;
      satsRef.current.rotation.z = 0.25;
    }
  });

  return (
    <group>
      {/* Core Navy Geodesic Globe */}
      <mesh>
        <icosahedronGeometry args={[1.28, 3]} />
        <meshStandardMaterial color="#0A1628" roughness={0.32} metalness={0.55} />
      </mesh>
      {/* Glowing Electric-Blue Lat/Long Wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.31, 2]} />
        <meshStandardMaterial color="#3B82F6" emissive="#2563EB" emissiveIntensity={0.65} wireframe />
      </mesh>
      {/* Translucent Atmospheric Halo */}
      <mesh>
        <sphereGeometry args={[1.46, 36, 36]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          transparent
          opacity={0.14}
          roughness={0.05}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      {/* Network Connection Arcs & Hub Nodes */}
      {arcs.map((pts, idx) => (
        <Line key={idx} points={pts} color="#38BDF8" lineWidth={1.6} transparent opacity={0.85} />
      ))}
      {hubs.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx === 0 ? 0.11 : 0.07, 14, 14]} />
          <meshStandardMaterial
            color={idx === 0 ? '#E0F2FE' : '#38BDF8'}
            emissive={idx === 0 ? '#38BDF8' : '#2563EB'}
            emissiveIntensity={idx === 0 ? 1.6 : 1.0}
          />
        </mesh>
      ))}
      {/* Orbiting Communication Satellites */}
      <group ref={satsRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.82, 0.015, 12, 72]} />
          <meshStandardMaterial color="#60A5FA" emissive="#2563EB" emissiveIntensity={0.65} />
        </mesh>
        <mesh position={[1.82, 0, 0]}>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}

function VisionPrismModel() {
  const ringsRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringsRef.current) {
      ringsRef.current.children.forEach((ring, idx) => {
        ring.rotation.z = t * (0.25 + idx * 0.1) * (idx % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <group>
      <mesh>
        <octahedronGeometry args={[0.92, 0]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          emissive="#2563EB"
          emissiveIntensity={0.5}
          transparent
          opacity={0.78}
          roughness={0.06}
          clearcoat={1}
          ior={1.52}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.4} />
      </mesh>
      <group ref={ringsRef}>
        {[1.25, 1.52, 1.78].map((r, idx) => (
          <mesh key={idx} rotation={[idx * 0.55 + 0.3, idx * 0.4, 0]}>
            <torusGeometry args={[r, 0.022, 14, 72]} />
            <meshStandardMaterial
              color={idx === 1 ? '#38BDF8' : '#2563EB'}
              emissive="#2563EB"
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function FloatingWebMobileMockups({ scrollProgress }: { scrollProgress: number }) {
  const syncDotRef = useRef<THREE.Mesh>(null);
  const arcCurve = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.35, 0.4, 0.25),
        new THREE.Vector3(0.45, 0.95, 0.72),
        new THREE.Vector3(1.1, 0.25, 0.42)
      ),
    []
  );
  const arcPoints = useMemo(() => arcCurve.getPoints(32), [arcCurve]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (syncDotRef.current) {
      const pos = arcCurve.getPointAt((t * 0.55) % 1);
      syncDotRef.current.position.copy(pos);
    }
  });

  return (
    <group rotation={[0, -0.18 + (scrollProgress - 0.5) * 0.35, 0]}>
      {/* Floating Glossy Desktop Web App Window */}
      <group position={[-0.65, 0.05, 0]} rotation={[0.04, 0.16, 0]}>
        <RoundedBox args={[2.1, 1.38, 0.1]} radius={0.1}>
          <meshStandardMaterial color="#0A1628" roughness={0.22} metalness={0.7} />
        </RoundedBox>
        <RoundedBox args={[1.9, 1.05, 0.03]} position={[0, -0.07, 0.06]} radius={0.07}>
          <meshPhysicalMaterial
            color="#2563EB"
            emissive="#1D4ED8"
            emissiveIntensity={0.45}
            transparent
            opacity={0.8}
            clearcoat={1}
          />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.52, 0.04]} position={[-0.4, -0.02, 0.16]} radius={0.05}>
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.6} />
        </RoundedBox>
      </group>

      {/* Companion 3D Smartphone Mockup */}
      <group position={[1.12, -0.15, 0.42]} rotation={[-0.06, -0.24, 0]}>
        <RoundedBox args={[0.88, 1.72, 0.12]} radius={0.12}>
          <meshStandardMaterial color="#0F172A" roughness={0.18} metalness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.76, 1.56, 0.03]} position={[0, 0, 0.06]} radius={0.09}>
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#2563EB"
            emissiveIntensity={0.55}
            clearcoat={1}
          />
        </RoundedBox>
      </group>

      {/* Live API Sync Arc */}
      <Line points={arcPoints} color="#38BDF8" lineWidth={1.8} transparent opacity={0.8} />
      <mesh ref={syncDotRef}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshBasicMaterial color="#E0F2FE" />
      </mesh>
    </group>
  );
}

function CareersWorkspaceModel() {
  const collabRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (collabRef.current) {
      collabRef.current.rotation.y = t * 0.45;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Laptop Keyboard Base */}
      <RoundedBox args={[2.05, 0.09, 1.42]} radius={0.05}>
        <meshStandardMaterial color="#0A1628" roughness={0.22} metalness={0.78} />
      </RoundedBox>
      {/* Hinged Display Screen */}
      <group position={[0, 0.68, -0.68]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[2.05, 1.32, 0.06]} radius={0.06}>
          <meshStandardMaterial color="#0F172A" roughness={0.2} metalness={0.72} />
        </RoundedBox>
        <RoundedBox args={[1.88, 1.16, 0.02]} position={[0, 0, 0.035]} radius={0.04}>
          <meshPhysicalMaterial
            color="#1E3A8A"
            emissive="#2563EB"
            emissiveIntensity={0.6}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Syntax Glow Bars */}
        {[-0.25, 0, 0.25].map((y, idx) => (
          <RoundedBox
            key={idx}
            args={[1.25 - idx * 0.2, 0.1, 0.02]}
            position={[-0.15, y, 0.07]}
            radius={0.02}
          >
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.0} />
          </RoundedBox>
        ))}
      </group>

      {/* Collaborative Team Nodes Ring Orbiting Workspace */}
      <group ref={collabRef} position={[0, 0.65, 0]}>
        {[0, 1, 2, 3].map((idx) => {
          const ang = (idx * Math.PI) / 2;
          return (
            <mesh key={idx} position={[Math.cos(ang) * 1.65, Math.sin(idx) * 0.25, Math.sin(ang) * 1.4]}>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#38BDF8' : '#2563EB'}
                emissive="#38BDF8"
                emissiveIntensity={0.95}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function InsightsKnowledgeHub() {
  return (
    <group rotation={[0.12, -0.25, 0]}>
      {/* Frosted Knowledge Tablet */}
      <RoundedBox args={[1.68, 2.05, 0.1]} radius={0.12}>
        <meshPhysicalMaterial
          color="#BAE6FD"
          emissive="#1D4ED8"
          emissiveIntensity={0.38}
          transparent
          opacity={0.78}
          roughness={0.06}
          clearcoat={1}
        />
      </RoundedBox>
      {/* Floating Code & Diagram Slabs */}
      <RoundedBox args={[1.05, 0.56, 0.06]} position={[0.45, 0.42, 0.36]} radius={0.07}>
        <meshStandardMaterial color="#0A1628" emissive="#2563EB" emissiveIntensity={0.5} />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.45, 0.06]} position={[-0.38, -0.4, 0.32]} radius={0.07}>
        <meshStandardMaterial color="#2563EB" emissive="#38BDF8" emissiveIntensity={0.65} />
      </RoundedBox>
      <mesh position={[-0.5, 0.62, 0.4]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.3} />
      </mesh>
    </group>
  );
}

function ContactCommunicationSphere() {
  const wavesRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (wavesRef.current) {
      wavesRef.current.children.forEach((ring, idx) => {
        const phase = (t * 0.55 + idx * 0.33) % 1;
        const scale = 0.9 + phase * 0.95;
        ring.scale.set(scale, scale, scale);
      });
    }
  });

  return (
    <group>
      {/* Glass Communication Core */}
      <mesh>
        <sphereGeometry args={[1.02, 48, 48]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          emissive="#1D4ED8"
          emissiveIntensity={0.5}
          transparent
          opacity={0.62}
          roughness={0.05}
          clearcoat={1}
          ior={1.48}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={0.85} wireframe />
      </mesh>

      {/* Expanding Signal Pulse Rings */}
      <group ref={wavesRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2.2, 0.25 * i, 0]}>
            <torusGeometry args={[1.15, 0.016, 12, 64]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
          </mesh>
        ))}
      </group>

      {/* Orbiting Connection Plaques */}
      {[
        [1.52, 0.45, 0.25],
        [-1.48, -0.35, 0.45],
        [0.25, 1.38, -0.55],
      ].map((pos, idx) => (
        <RoundedBox
          key={idx}
          args={[0.42, 0.28, 0.06]}
          position={pos as [number, number, number]}
          radius={0.05}
        >
          <meshStandardMaterial color="#0A1628" emissive="#38BDF8" emissiveIntensity={0.6} />
        </RoundedBox>
      ))}
    </group>
  );
}

export function PageSceneModelMesh({
  variant,
  scrollProgress = 0.5,
}: {
  variant: PageSceneVariant;
  scrollProgress?: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (rootRef.current) {
      if (variant !== 'mockups') {
        rootRef.current.rotation.y += delta * 0.2;
      }
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.16,
        0.05
      );
    }
  });

  return (
    <Float speed={1.35} rotationIntensity={0.14} floatIntensity={0.3}>
      <group ref={rootRef}>
        {variant === 'globe' && <DigitalGlobeModel />}
        {variant === 'vision' && <VisionPrismModel />}
        {variant === 'mockups' && <FloatingWebMobileMockups scrollProgress={scrollProgress} />}
        {variant === 'workspace' && <CareersWorkspaceModel />}
        {variant === 'insights-hub' && <InsightsKnowledgeHub />}
        {variant === 'contact-sphere' && <ContactCommunicationSphere />}
      </group>
    </Float>
  );
}
