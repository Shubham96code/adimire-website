'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export type IndustrySceneVariant =
  | 'healthcare'
  | 'agriculture'
  | 'real-estate'
  | 'finance'
  | 'retail'
  | 'education'
  | 'solutions';

function HealthcareDnaModel() {
  const rungs = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const y = (i - 5.5) * 0.21;
      const angle = i * 0.52;
      const r = 0.62;
      arr.push({
        y,
        a: [Math.cos(angle) * r, y, Math.sin(angle) * r] as [number, number, number],
        b: [Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r] as [number, number, number],
      });
    }
    return arr;
  }, []);

  return (
    <group>
      <group rotation={[0, 0, 0.24]}>
        {rungs.map((rung, idx) => (
          <group key={idx}>
            <Line
              points={[rung.a, rung.b]}
              color="#7DD3FC"
              lineWidth={1.6}
              transparent
              opacity={0.7}
            />
            <mesh position={rung.a}>
              <sphereGeometry args={[0.088, 14, 14]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={1.0} />
            </mesh>
            <mesh position={rung.b}>
              <sphereGeometry args={[0.088, 14, 14]} />
              <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating Glass Medical Telemetry Cross Plaque */}
      <group position={[1.05, 0.45, 0.3]}>
        <RoundedBox args={[0.72, 0.72, 0.08]} radius={0.1}>
          <meshPhysicalMaterial
            color="#BAE6FD"
            transparent
            opacity={0.35}
            roughness={0.05}
            clearcoat={1}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.38, 0.12, 0.04]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.12, 0.38, 0.04]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
        </mesh>
      </group>
    </group>
  );
}

function AgricultureDroneModel() {
  const droneRef = useRef<THREE.Group>(null);
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.7, 2.7, 16, 16);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, Math.sin(x * 2.1) * 0.14 + Math.cos(z * 1.8) * 0.12 - 0.55);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (droneRef.current) {
      droneRef.current.position.x = Math.cos(t * 0.8) * 0.55;
      droneRef.current.position.z = Math.sin(t * 0.8) * 0.45;
      droneRef.current.position.y = 0.62 + Math.sin(t * 2.1) * 0.08;
      droneRef.current.rotation.y = -t * 0.8;
    }
  });

  return (
    <group>
      {/* Digital Field Elevation Grid */}
      <mesh geometry={terrainGeo}>
        <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.45} wireframe />
      </mesh>
      {/* Soil Sensor Pillars */}
      {[
        [-0.7, -0.35, 0.5],
        [0.65, -0.35, -0.45],
        [0.15, -0.35, 0.68],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.04, 0.04, 0.42, 12]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
        </mesh>
      ))}
      {/* Hovering Agri-Tech Telemetry Drone */}
      <group ref={droneRef} position={[0, 0.62, 0]}>
        <RoundedBox args={[0.42, 0.12, 0.42]} radius={0.05}>
          <meshStandardMaterial color="#0A1628" roughness={0.2} metalness={0.75} />
        </RoundedBox>
        {[
          [-0.36, 0.08, -0.36],
          [0.36, 0.08, -0.36],
          [-0.36, 0.08, 0.36],
          [0.36, 0.08, 0.36],
        ].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.018, 8, 20]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function RealEstateSkylineModel() {
  const towers = useMemo(
    () => [
      { x: -0.78, z: -0.35, w: 0.44, h: 1.35, d: 0.44, glass: true },
      { x: -0.22, z: 0.12, w: 0.54, h: 2.05, d: 0.54, glass: false },
      { x: 0.38, z: -0.25, w: 0.48, h: 1.65, d: 0.48, glass: true },
      { x: 0.78, z: 0.38, w: 0.42, h: 1.15, d: 0.42, glass: false },
      { x: -0.58, z: 0.55, w: 0.46, h: 0.95, d: 0.46, glass: true },
      { x: 0.15, z: 0.58, w: 0.4, h: 1.42, d: 0.4, glass: true },
    ],
    []
  );

  return (
    <group position={[0, -0.75, 0]}>
      {/* Blueprint Ground Platform */}
      <RoundedBox args={[2.5, 0.1, 2.2]} position={[0, -0.05, 0.1]} radius={0.05}>
        <meshStandardMaterial color="#0A1628" roughness={0.3} metalness={0.6} />
      </RoundedBox>
      <gridHelper args={[2.4, 10, '#38BDF8', '#1E3A8A']} position={[0, 0.01, 0.1]} />

      {/* Architectural Skyscraper Towers */}
      {towers.map((t, idx) => (
        <group key={idx} position={[t.x, t.h / 2, t.z]}>
          <RoundedBox args={[t.w, t.h, t.d]} radius={0.04}>
            <meshPhysicalMaterial
              color={t.glass ? '#38BDF8' : '#1E3A8A'}
              emissive={t.glass ? '#2563EB' : '#0F172A'}
              emissiveIntensity={t.glass ? 0.45 : 0.25}
              transparent={t.glass}
              opacity={t.glass ? 0.72 : 1}
              roughness={0.08}
              metalness={0.5}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh position={[0, t.h / 2 + 0.03, 0]}>
            <boxGeometry args={[t.w * 0.72, 0.04, t.d * 0.72]} />
            <meshStandardMaterial color="#BAE6FD" emissive="#38BDF8" emissiveIntensity={1.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FinanceChartsModel() {
  const barsRef = useRef<THREE.Group>(null);
  const heights = useMemo(() => [0.65, 1.05, 0.85, 1.38, 1.82], []);

  const trendGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.05, -0.35, 0.38),
      new THREE.Vector3(-0.5, 0.15, 0.38),
      new THREE.Vector3(0.05, -0.05, 0.38),
      new THREE.Vector3(0.55, 0.55, 0.38),
      new THREE.Vector3(1.1, 0.98, 0.38),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.045, 12, false);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (barsRef.current) {
      barsRef.current.children.forEach((c, idx) => {
        const s = 0.85 + Math.sin(t * 2.0 + idx * 0.6) * 0.12;
        c.scale.y = s;
      });
    }
  });

  return (
    <group position={[0, -0.25, 0]}>
      <RoundedBox args={[2.5, 0.1, 1.1]} position={[0, -0.75, 0]} radius={0.05}>
        <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.7} />
      </RoundedBox>
      <group ref={barsRef}>
        {heights.map((h, idx) => (
          <RoundedBox
            key={idx}
            args={[0.28, h, 0.28]}
            position={[-0.92 + idx * 0.46, -0.7 + h / 2, 0]}
            radius={0.04}
          >
            <meshPhysicalMaterial
              color={idx >= 3 ? '#10B981' : idx % 2 === 0 ? '#2563EB' : '#38BDF8'}
              emissive={idx >= 3 ? '#059669' : '#2563EB'}
              emissiveIntensity={0.45}
              roughness={0.12}
              clearcoat={1}
            />
          </RoundedBox>
        ))}
      </group>
      <mesh geometry={trendGeo}>
        <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function RetailBagModel() {
  return (
    <group rotation={[0.06, -0.26, 0]}>
      {/* Frosted Glass Shopping Tote */}
      <RoundedBox args={[1.42, 1.55, 0.72]} position={[0, -0.15, 0]} radius={0.12}>
        <meshPhysicalMaterial
          color="#38BDF8"
          emissive="#1D4ED8"
          emissiveIntensity={0.4}
          transparent
          opacity={0.74}
          roughness={0.06}
          clearcoat={1}
          ior={1.48}
        />
      </RoundedBox>
      {/* Bag Handles */}
      {[-0.22, 0.22].map((z, idx) => (
        <mesh key={idx} position={[0, 0.62, z]}>
          <torusGeometry args={[0.38, 0.042, 14, 36, Math.PI]} />
          <meshStandardMaterial color="#0A1628" roughness={0.22} metalness={0.75} />
        </mesh>
      ))}
      {/* Orbiting Digital Payment Card */}
      <RoundedBox
        args={[0.92, 0.56, 0.05]}
        position={[0.75, -0.32, 0.65]}
        rotation={[0.1, -0.3, 0.14]}
        radius={0.06}
      >
        <meshStandardMaterial color="#0A1628" emissive="#2563EB" emissiveIntensity={0.5} metalness={0.65} />
      </RoundedBox>
    </group>
  );
}

function EducationBookModel() {
  return (
    <group>
      {/* Open Holographic Book Pages */}
      <RoundedBox
        args={[1.15, 0.08, 1.5]}
        position={[-0.56, -0.35, 0]}
        rotation={[0.15, 0, -0.22]}
        radius={0.03}
      >
        <meshPhysicalMaterial color="#BAE6FD" emissive="#2563EB" emissiveIntensity={0.35} clearcoat={1} />
      </RoundedBox>
      <RoundedBox
        args={[1.15, 0.08, 1.5]}
        position={[0.56, -0.35, 0]}
        rotation={[0.15, 0, 0.22]}
        radius={0.03}
      >
        <meshPhysicalMaterial color="#BAE6FD" emissive="#38BDF8" emissiveIntensity={0.35} clearcoat={1} />
      </RoundedBox>
      {/* Graduation Cap Floating Overhead */}
      <group position={[0, 0.58, 0]} rotation={[0.15, 0.5, 0.12]}>
        <mesh>
          <cylinderGeometry args={[0.42, 0.48, 0.26, 24]} />
          <meshStandardMaterial color="#0A1628" roughness={0.3} metalness={0.5} />
        </mesh>
        <RoundedBox args={[1.18, 0.07, 1.18]} position={[0, 0.16, 0]} radius={0.02}>
          <meshStandardMaterial color="#2563EB" emissive="#1D4ED8" emissiveIntensity={0.45} />
        </RoundedBox>
      </group>
    </group>
  );
}

function SolutionsHubModel() {
  return (
    <group>
      {/* Central Translucent SaaS Hub */}
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          emissive="#2563EB"
          emissiveIntensity={0.55}
          transparent
          opacity={0.76}
          roughness={0.06}
          clearcoat={1}
        />
      </mesh>
      {[
        { pos: [1.42, 0.45, 0.3] as [number, number, number], col: '#2563EB' },
        { pos: [-1.42, 0.38, -0.2] as [number, number, number], col: '#0EA5E9' },
        { pos: [0.35, -1.05, 1.05] as [number, number, number], col: '#0A1628' },
        { pos: [-0.45, 1.05, -0.9] as [number, number, number], col: '#38BDF8' },
      ].map((sat, idx) => (
        <group key={idx}>
          <Line points={[[0, 0, 0], sat.pos]} color="#38BDF8" lineWidth={1.3} transparent opacity={0.55} />
          <RoundedBox args={[0.45, 0.35, 0.35]} position={sat.pos} radius={0.07}>
            <meshStandardMaterial color={sat.col} emissive="#2563EB" emissiveIntensity={0.45} metalness={0.5} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

export function IndustryModelMesh({ variant }: { variant: IndustrySceneVariant }) {
  const rootRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * 0.22;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.18,
        0.05
      );
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.32}>
      <group ref={rootRef}>
        {variant === 'healthcare' && <HealthcareDnaModel />}
        {variant === 'agriculture' && <AgricultureDroneModel />}
        {variant === 'real-estate' && <RealEstateSkylineModel />}
        {variant === 'finance' && <FinanceChartsModel />}
        {variant === 'retail' && <RetailBagModel />}
        {variant === 'education' && <EducationBookModel />}
        {variant === 'solutions' && <SolutionsHubModel />}
      </group>
    </Float>
  );
}
