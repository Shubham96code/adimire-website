'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export type ServiceSceneVariant =
  | 'web'
  | 'mobile'
  | 'ai'
  | 'cloud'
  | 'cybersecurity'
  | 'ux'
  | 'devops'
  | 'database'
  | 'saas'
  | 'custom';

function WebModel({ hovered }: { hovered: boolean }) {
  const barGroup = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (barGroup.current) {
      barGroup.current.children.forEach((child, idx) => {
        child.scale.y = 0.65 + 0.45 * Math.sin(t * 2.2 + idx * 0.9);
      });
    }
  });

  return (
    <group rotation={[-0.08, hovered ? 0.25 : 0.14, 0]}>
      {/* Main Glossy Browser Frame */}
      <RoundedBox args={[2.55, 1.65, 0.12]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.65} />
      </RoundedBox>
      {/* Translucent Glass Viewport */}
      <RoundedBox args={[2.32, 1.24, 0.04]} position={[0, -0.09, 0.08]} radius={0.08}>
        <meshPhysicalMaterial
          color="#1E3A8A"
          transparent
          opacity={0.78}
          roughness={0.08}
          clearcoat={1}
        />
      </RoundedBox>
      {/* Top Window Control Dots */}
      {[-0.98, -0.84, -0.7].map((x, i) => (
        <mesh key={i} position={[x, 0.67, 0.08]}>
          <sphereGeometry args={[0.038, 12, 12]} />
          <meshStandardMaterial
            color={i === 2 ? '#38BDF8' : i === 1 ? '#60A5FA' : '#94A3B8'}
            emissive={i === 2 ? '#38BDF8' : '#2563EB'}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      {/* URL Bar Pill */}
      <RoundedBox args={[1.15, 0.1, 0.03]} position={[0.1, 0.67, 0.08]} radius={0.04}>
        <meshStandardMaterial color="#1E293B" emissive="#2563EB" emissiveIntensity={0.25} />
      </RoundedBox>
      {/* Floating Hero UI Card */}
      <RoundedBox args={[1.18, 0.72, 0.06]} position={[-0.44, 0.05, 0.28]} radius={0.07}>
        <meshPhysicalMaterial
          color="#38BDF8"
          emissive="#2563EB"
          emissiveIntensity={0.45}
          transparent
          opacity={0.82}
          roughness={0.1}
          clearcoat={1}
        />
      </RoundedBox>
      {/* Offset Live Chart Card */}
      <RoundedBox args={[0.88, 0.84, 0.06]} position={[0.66, -0.06, 0.36]} radius={0.07}>
        <meshStandardMaterial color="#0F172A" roughness={0.22} metalness={0.5} />
      </RoundedBox>
      <group ref={barGroup} position={[0.4, -0.25, 0.43]}>
        {[0, 0.17, 0.34, 0.51].map((x, idx) => (
          <mesh key={idx} position={[x, 0.15, 0]}>
            <boxGeometry args={[0.09, 0.38, 0.05]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#38BDF8' : '#2563EB'}
              emissive={idx % 2 === 0 ? '#38BDF8' : '#2563EB'}
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function MobileModel() {
  const widgetRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (widgetRef.current) {
      widgetRef.current.children.forEach((c, idx) => {
        c.position.y = (idx === 0 ? 0.55 : idx === 1 ? -0.1 : -0.62) + Math.sin(t * 2 + idx) * 0.07;
      });
    }
  });

  return (
    <group rotation={[0.08, -0.32, 0]}>
      {/* Titanium/Navy Phone Body */}
      <RoundedBox args={[1.18, 2.34, 0.15]} radius={0.16} smoothness={5}>
        <meshStandardMaterial color="#0A1628" roughness={0.18} metalness={0.78} />
      </RoundedBox>
      {/* Glass Display Panel */}
      <RoundedBox args={[1.04, 2.16, 0.03]} position={[0, 0, 0.08]} radius={0.12}>
        <meshPhysicalMaterial
          color="#1D4ED8"
          emissive="#1E40AF"
          emissiveIntensity={0.55}
          roughness={0.06}
          clearcoat={1}
        />
      </RoundedBox>
      {/* Dynamic Island Pill */}
      <RoundedBox args={[0.32, 0.075, 0.02]} position={[0, 0.92, 0.11]} radius={0.035}>
        <meshStandardMaterial color="#020617" />
      </RoundedBox>
      {/* Floating App Feature Layers */}
      <group ref={widgetRef}>
        <RoundedBox args={[0.88, 0.42, 0.05]} position={[0.56, 0.55, 0.34]} radius={0.07}>
          <meshPhysicalMaterial
            color="#38BDF8"
            emissive="#0EA5E9"
            emissiveIntensity={0.5}
            transparent
            opacity={0.85}
            clearcoat={1}
          />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.38, 0.05]} position={[-0.6, -0.1, 0.38]} radius={0.07}>
          <meshStandardMaterial color="#2563EB" emissive="#1D4ED8" emissiveIntensity={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.74, 0.34, 0.05]} position={[0.45, -0.62, 0.3]} radius={0.06}>
          <meshStandardMaterial color="#0F172A" emissive="#38BDF8" emissiveIntensity={0.35} />
        </RoundedBox>
      </group>
    </group>
  );
}

function AiBrainModel() {
  const pulseGroupRef = useRef<THREE.Group>(null);

  const { nodes, edges } = useMemo(() => {
    const pts: [number, number, number][] = [];
    // Dual cortical hemisphere arrangement (left & right clusters)
    for (let i = 0; i < 28; i++) {
      const side = i < 14 ? -1 : 1;
      const localIdx = i % 14;
      const t = (localIdx + 0.5) / 14;
      const phi = Math.acos(1 - 2 * t * 0.85);
      const theta = localIdx * 2.39996;
      const x = side * (0.28 + Math.abs(Math.sin(phi) * Math.cos(theta)) * 0.82);
      const y = Math.cos(phi) * 0.86;
      const z = Math.sin(phi) * Math.sin(theta) * 1.05;
      pts.push([x, y, z]);
    }
    pts.push([0, -0.15, 0]); // Central thalamus bridge

    const conns: [number, number][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        const d = Math.hypot(dx, dy, dz);
        if (d < 0.92 || (j === pts.length - 1 && i % 4 === 0)) {
          conns.push([i, j]);
        }
      }
    }
    return { nodes: pts, edges: conns };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulseGroupRef.current && edges.length > 0) {
      pulseGroupRef.current.children.forEach((pulse, pIdx) => {
        const edgeIdx = (Math.floor(t * 1.4 + pIdx * 3) + pIdx * 7) % edges.length;
        const frac = (t * 1.4 + pIdx * 0.25) % 1;
        const [aIdx, bIdx] = edges[edgeIdx];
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
    <group>
      {/* Translucent Brain Envelope Halo */}
      <mesh position={[-0.5, 0.05, 0]} scale={[0.72, 0.82, 1.0]}>
        <sphereGeometry args={[0.92, 24, 24]} />
        <meshPhysicalMaterial
          color="#2563EB"
          transparent
          opacity={0.14}
          roughness={0.1}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0.5, 0.05, 0]} scale={[0.72, 0.82, 1.0]}>
        <sphereGeometry args={[0.92, 24, 24]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          transparent
          opacity={0.14}
          roughness={0.1}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Neural Axons */}
      {edges.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[nodes[a], nodes[b]]}
          color={idx % 3 === 0 ? '#38BDF8' : '#3B82F6'}
          lineWidth={1.1}
          transparent
          opacity={0.45}
        />
      ))}

      {/* Synaptic Neurons */}
      {nodes.map((pos, idx) => {
        const isCore = idx === nodes.length - 1;
        return (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[isCore ? 0.16 : 0.068, 14, 14]} />
            <meshStandardMaterial
              color={isCore ? '#E0F2FE' : idx % 2 === 0 ? '#38BDF8' : '#60A5FA'}
              emissive={isCore ? '#38BDF8' : '#2563EB'}
              emissiveIntensity={isCore ? 1.5 : 0.9}
            />
          </mesh>
        );
      })}

      {/* Firing Synaptic Signal Pulses */}
      <group ref={pulseGroupRef}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CloudModel() {
  const pulseRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pulseRef.current) {
      pulseRef.current.children.forEach((node, idx) => {
        const f = ((t * 0.9 + idx * 0.33) % 1);
        node.position.y = THREE.MathUtils.lerp(0.4, -0.82, f);
      });
    }
  });

  return (
    <group>
      {/* Translucent Glass Cloud Canopy */}
      <group position={[0, 0.55, 0]}>
        {[
          { pos: [0, 0.18, 0] as [number, number, number], r: 0.62 },
          { pos: [-0.62, -0.05, 0.08] as [number, number, number], r: 0.48 },
          { pos: [0.64, -0.06, -0.04] as [number, number, number], r: 0.46 },
          { pos: [-0.25, -0.1, -0.22] as [number, number, number], r: 0.44 },
          { pos: [0.28, -0.1, 0.22] as [number, number, number], r: 0.44 },
        ].map((lobe, idx) => (
          <mesh key={idx} position={lobe.pos}>
            <sphereGeometry args={[lobe.r, 28, 28]} />
            <meshPhysicalMaterial
              color="#7DD3FC"
              emissive="#2563EB"
              emissiveIntensity={0.42}
              transparent
              opacity={0.78}
              roughness={0.08}
              clearcoat={1}
              ior={1.45}
            />
          </mesh>
        ))}
      </group>

      {/* Server Blades Under Cloud */}
      {[-0.85, 0, 0.85].map((x, idx) => (
        <group key={idx} position={[x, -0.85, 0]}>
          <RoundedBox args={[0.62, 0.48, 0.72]} radius={0.06}>
            <meshStandardMaterial color="#0A1628" roughness={0.28} metalness={0.72} />
          </RoundedBox>
          <mesh position={[0.16, 0.1, 0.37]}>
            <sphereGeometry args={[0.036, 10, 10]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.4} />
          </mesh>
          <Line
            points={[[x, 0.4, 0], [x, -0.6, 0]]}
            color="#38BDF8"
            lineWidth={1.6}
            transparent
            opacity={0.65}
          />
        </group>
      ))}

      {/* Traveling Cloud-to-Rack Data Pulses */}
      <group ref={pulseRef}>
        {[-0.85, 0, 0.85].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial color="#E0F2FE" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CybersecurityShieldModel() {
  const shieldGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.25);
    shape.lineTo(0.95, 0.88);
    shape.bezierCurveTo(0.96, 0.1, 0.65, -0.78, 0, -1.25);
    shape.bezierCurveTo(-0.65, -0.78, -0.96, 0.1, -0.95, 0.88);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.55;
      ring1Ref.current.rotation.x = Math.PI / 2.6;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.48;
      ring2Ref.current.rotation.z = Math.PI / 5;
    }
  });

  return (
    <group>
      {/* Transparent Faceted Glass Shield */}
      <mesh geometry={shieldGeo}>
        <meshPhysicalMaterial
          color="#60A5FA"
          emissive="#1D4ED8"
          emissiveIntensity={0.45}
          transparent
          opacity={0.55}
          roughness={0.06}
          metalness={0.1}
          clearcoat={1}
          ior={1.5}
        />
      </mesh>
      {/* Inner Wireframe Hex Shield Matrix */}
      <mesh geometry={shieldGeo} scale={0.78}>
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>
      {/* Central Cryptographic Core */}
      <mesh>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#E0F2FE"
          emissive="#38BDF8"
          emissiveIntensity={1.25}
          roughness={0.15}
        />
      </mesh>
      {/* Rotating Encryption Orbit Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.45, 0.022, 16, 80]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.85} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.65, 0.016, 16, 80]} />
        <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.75} />
      </mesh>
    </group>
  );
}

function UxStudioModel() {
  const bezierCurveGeo = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-0.9, -0.35, 0.25),
      new THREE.Vector3(-0.3, 0.72, 0.52),
      new THREE.Vector3(0.45, -0.58, 0.48),
      new THREE.Vector3(0.95, 0.48, 0.26)
    );
    return new THREE.TubeGeometry(curve, 48, 0.035, 12, false);
  }, []);

  return (
    <group rotation={[-0.08, 0.18, 0]}>
      {/* Frosted Artboard */}
      <RoundedBox args={[2.35, 1.55, 0.08]} radius={0.12}>
        <meshPhysicalMaterial
          color="#E0F2FE"
          emissive="#1E40AF"
          emissiveIntensity={0.28}
          transparent
          opacity={0.75}
          roughness={0.08}
          clearcoat={1}
        />
      </RoundedBox>
      {/* Layered Floating Design Cards */}
      <RoundedBox args={[0.85, 0.56, 0.05]} position={[-0.58, 0.28, 0.24]} radius={0.06}>
        <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.92, 0.46, 0.05]} position={[0.52, -0.32, 0.3]} radius={0.06}>
        <meshStandardMaterial color="#2563EB" emissive="#1D4ED8" emissiveIntensity={0.5} />
      </RoundedBox>
      {/* Glowing Bezier Curve Path */}
      <mesh geometry={bezierCurveGeo}>
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.1} />
      </mesh>
      {/* Design Color Swatch Spheres */}
      {[-0.8, -0.5, -0.2].map((x, idx) => (
        <mesh key={idx} position={[x, -0.48, 0.2]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial
            color={idx === 0 ? '#38BDF8' : idx === 1 ? '#2563EB' : '#818CF8'}
            emissive={idx === 0 ? '#38BDF8' : '#2563EB'}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

function DevOpsInfinityModel() {
  const podsRef = useRef<THREE.Group>(null);

  const { curve, tubeGeo } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (1.55 * Math.cos(t)) / denom;
      const y = (1.1 * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t) * 0.35;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const c = new THREE.CatmullRomCurve3(pts, true);
    const geo = new THREE.TubeGeometry(c, 128, 0.07, 16, true);
    return { curve: c, tubeGeo: geo };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (podsRef.current) {
      podsRef.current.children.forEach((pod, idx) => {
        const u = ((t * 0.16 + idx * 0.25) % 1);
        const pos = curve.getPointAt(u);
        pod.position.copy(pos);
      });
    }
  });

  return (
    <group>
      {/* Continuous Infinity CI/CD Conduit */}
      <mesh geometry={tubeGeo}>
        <meshPhysicalMaterial
          color="#2563EB"
          emissive="#1D4ED8"
          emissiveIntensity={0.45}
          roughness={0.14}
          metalness={0.55}
          clearcoat={1}
        />
      </mesh>
      {/* Twin Loop Gears */}
      <mesh position={[-0.78, 0, -0.05]}>
        <torusGeometry args={[0.36, 0.055, 12, 24]} />
        <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.75} />
      </mesh>
      <mesh position={[0.78, 0, -0.05]}>
        <torusGeometry args={[0.36, 0.055, 12, 24]} />
        <meshStandardMaterial color="#0A1628" roughness={0.25} metalness={0.75} />
      </mesh>
      {/* Animated Container Pods */}
      <group ref={podsRef}>
        {[0, 1, 2, 3].map((idx) => (
          <mesh key={idx}>
            <sphereGeometry args={[0.135, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#E0F2FE' : '#38BDF8'}
              emissive={idx % 2 === 0 ? '#38BDF8' : '#10B981'}
              emissiveIntensity={1.25}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DatabaseStackModel() {
  const packetsRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (packetsRef.current) {
      packetsRef.current.rotation.y = t * 1.1;
    }
  });

  return (
    <group>
      {/* Central Data Spindle */}
      <mesh>
        <cylinderGeometry args={[0.16, 0.16, 1.85, 24]} />
        <meshStandardMaterial color="#38BDF8" emissive="#2563EB" emissiveIntensity={1.0} />
      </mesh>
      {/* 3 Translucent Crystal Cylinder Platters */}
      {[-0.68, 0, 0.68].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[1.08, 1.08, 0.34, 48]} />
            <meshPhysicalMaterial
              color={idx === 1 ? '#38BDF8' : '#2563EB'}
              emissive="#1D4ED8"
              emissiveIntensity={0.35}
              transparent
              opacity={0.72}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.09, 0.022, 12, 64]} />
            <meshStandardMaterial color="#BAE6FD" emissive="#38BDF8" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
      {/* Orbiting Query Nodes */}
      <group ref={packetsRef}>
        {[0, 1, 2].map((i) => {
          const ang = (i * Math.PI * 2) / 3;
          return (
            <mesh key={i} position={[Math.cos(ang) * 1.48, (i - 1) * 0.52, Math.sin(ang) * 1.48]}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.3} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function SaasPlatformModel() {
  return (
    <group rotation={[0.14, -0.3, 0]}>
      <mesh>
        <cylinderGeometry args={[0.14, 0.14, 1.9, 20]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.95} />
      </mesh>
      {[
        { y: -0.68, w: 1.95, d: 1.4, col: '#0A1628' },
        { y: 0, w: 1.65, d: 1.2, col: '#2563EB' },
        { y: 0.68, w: 1.35, d: 1.0, col: '#38BDF8' },
      ].map((deck, idx) => (
        <RoundedBox
          key={idx}
          args={[deck.w, 0.24, deck.d]}
          position={[0, deck.y, 0]}
          radius={0.08}
        >
          <meshPhysicalMaterial
            color={deck.col}
            emissive={idx > 0 ? '#1D4ED8' : '#000000'}
            emissiveIntensity={0.35}
            transparent={idx > 0}
            opacity={idx > 0 ? 0.82 : 1}
            roughness={0.14}
            metalness={0.4}
            clearcoat={1}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function CustomModularMatrix() {
  const cubesRef = useRef<THREE.Group>(null);
  const dirs = useMemo<[number, number, number][]>(
    () => [
      [-1, -1, -1],
      [1, -1, -1],
      [-1, 1, -1],
      [1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [-1, 1, 1],
      [1, 1, 1],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const spread = 0.48 + (0.5 + 0.5 * Math.sin(t * 1.4)) * 0.22;
    if (cubesRef.current) {
      cubesRef.current.children.forEach((child, idx) => {
        const d = dirs[idx];
        child.position.set(d[0] * spread, d[1] * spread, d[2] * spread);
      });
    }
  });

  return (
    <group>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={1.45} />
      </mesh>
      <group ref={cubesRef}>
        {dirs.map((d, idx) => (
          <RoundedBox
            key={idx}
            args={[0.56, 0.56, 0.56]}
            position={[d[0] * 0.52, d[1] * 0.52, d[2] * 0.52]}
            radius={0.08}
          >
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? '#0A1628' : '#2563EB'}
              emissive={idx % 2 === 0 ? '#000000' : '#1D4ED8'}
              emissiveIntensity={0.3}
              roughness={0.18}
              metalness={0.62}
              clearcoat={0.8}
            />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}

export function ServiceModelMesh({ variant }: { variant: ServiceSceneVariant }) {
  const rootRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = React.useState(false);

  useFrame((state, delta) => {
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * (hovered ? 0.45 : 0.22);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.2,
        0.05
      );
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.16} floatIntensity={0.35}>
      <group
        ref={rootRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {variant === 'web' && <WebModel hovered={hovered} />}
        {variant === 'mobile' && <MobileModel />}
        {variant === 'ai' && <AiBrainModel />}
        {variant === 'cloud' && <CloudModel />}
        {variant === 'cybersecurity' && <CybersecurityShieldModel />}
        {variant === 'ux' && <UxStudioModel />}
        {variant === 'devops' && <DevOpsInfinityModel />}
        {variant === 'database' && <DatabaseStackModel />}
        {variant === 'saas' && <SaasPlatformModel />}
        {variant === 'custom' && <CustomModularMatrix />}
      </group>
    </Float>
  );
}
