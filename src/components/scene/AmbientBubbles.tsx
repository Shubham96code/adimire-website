'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface AmbientBubblesProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isLowEnd: boolean;
  isMobile: boolean;
  mode: 'home' | 'inner';
}

const PARTICLE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  attribute float aPhase;
  attribute float aSize;
  varying float vPhase;

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * 0.14 + uScroll * 1.4 + 4.5, 9.0) - 4.5;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.15;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (160.0 / -mvPos.z);
    vPhase = aPhase;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform float uTime;
  varying float vPhase;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float radial = pow(1.0 - d * 2.0, 2.2);
    float shimmer = 0.55 + 0.45 * sin(uTime * 1.8 + vPhase * 5.0);
    vec3 col = mix(vec3(0.45, 0.85, 1.0), vec3(0.95, 0.96, 1.0), radial);
    gl_FragColor = vec4(col, radial * shimmer * 0.68);
  }
`;

export default function AmbientBubbles({
  scrollRef,
  pointerRef,
  isLowEnd,
  isMobile,
  mode,
}: AmbientBubblesProps) {
  const bubblesGroupRef = useRef<THREE.Group>(null);

  const bubbleSpecs = useMemo(() => {
    const count =
      mode === 'inner'
        ? isMobile || isLowEnd
          ? 4
          : 7
        : isMobile || isLowEnd
          ? 6
          : 12;

    const specs = [];
    for (let i = 0; i < count; i++) {
      const seedA = ((i * 67 + 19) % 100) / 100;
      const seedB = ((i * 137 + 41) % 100) / 100;
      const seedC = ((i * 211 + 73) % 100) / 100;

      specs.push({
        baseX: (seedA - 0.5) * 9.5,
        baseY: (seedB - 0.5) * 6.5,
        baseZ: -1.8 + seedC * 1.4,
        radius: 0.14 + seedB * 0.24,
        speed: 0.18 + seedC * 0.22,
        phase: seedA * Math.PI * 2,
      });
    }
    return specs;
  }, [isLowEnd, isMobile, mode]);

  const particleGeometry = useMemo(() => {
    const count =
      mode === 'inner'
        ? isMobile
          ? 16
          : 34
        : isMobile
          ? 24
          : 60;

    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const u = ((i * 53 + 11) % 1000) / 1000;
      const v = ((i * 179 + 29) % 1000) / 1000;
      const w = ((i * 293 + 61) % 1000) / 1000;

      positions[i * 3] = (u - 0.5) * 12;
      positions[i * 3 + 1] = (v - 0.5) * 9;
      positions[i * 3 + 2] = -2.2 + w * 2.5;
      phases[i] = u * Math.PI * 2;
      sizes[i] = 0.7 + v * 1.4;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [isMobile, mode]);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    particleUniforms.uTime.value = t;
    particleUniforms.uScroll.value = THREE.MathUtils.lerp(
      particleUniforms.uScroll.value,
      scrollRef.current,
      0.08
    );

    if (bubblesGroupRef.current) {
      bubblesGroupRef.current.children.forEach((mesh, idx) => {
        const spec = bubbleSpecs[idx];
        if (!spec) return;
        const wrappedY =
          ((((spec.baseY + t * spec.speed + scrollRef.current * 2.4 + 3.6) % 7.2) + 7.2) % 7.2) -
          3.6;
        mesh.position.x =
          spec.baseX +
          Math.sin(t * 0.45 + spec.phase) * 0.22 +
          pointerRef.current.x * (0.28 + spec.radius);
        mesh.position.y = wrappedY + pointerRef.current.y * 0.18;
        mesh.position.z = spec.baseZ;
      });
    }
  });

  return (
    <group>
      {/* Floating Refractive Glass Bubbles */}
      <group ref={bubblesGroupRef}>
        {bubbleSpecs.map((b, idx) => (
          <mesh key={idx} position={[b.baseX, b.baseY, b.baseZ]}>
            <sphereGeometry args={[b.radius, isLowEnd ? 18 : 28, isLowEnd ? 18 : 28]} />
            {isLowEnd ? (
              <meshPhysicalMaterial
                color="#E0F2FE"
                transparent
                opacity={0.32}
                roughness={0.05}
                clearcoat={1}
                iridescence={0.6}
              />
            ) : (
              <MeshTransmissionMaterial
                samples={2}
                resolution={128}
                transmission={0.92}
                thickness={0.35}
                ior={1.36}
                roughness={0.04}
                chromaticAberration={0.02}
                color="#F0F9FF"
              />
            )}
          </mesh>
        ))}
      </group>

      {/* Drifting Light Dust Particles */}
      <points geometry={particleGeometry}>
        <shaderMaterial
          vertexShader={PARTICLE_VERT}
          fragmentShader={PARTICLE_FRAG}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
