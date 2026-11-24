'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import StudioLighting from './StudioLighting';

const BELL_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vProgress;
  varying float vAngle;
  varying float vPulse;

  void main() {
    vec3 pos = position;
    // y spans roughly from 0 (rim) to 1.05 (crown)
    float normY = clamp(pos.y / 1.05, 0.0, 1.0);
    float progress = 1.0 - normY; // 0 at crown, 1 at skirt margin
    float angle = atan(pos.z, pos.x);

    // Swimming propulsion wave propagating crown -> margin
    float phase = uTime * 1.85 - progress * 2.9;
    float pulse = sin(phase);
    float radialExpand = 1.0 + pulse * (0.14 * smoothstep(0.1, 1.0, progress));

    // Subtle biological flute scalloping along skirt rim
    float lobes = sin(angle * 16.0) * 0.032 * pow(progress, 2.2);
    float secondary = cos(angle * 8.0 + uTime * 0.9) * 0.018 * progress;

    pos.x *= radialExpand + lobes + secondary;
    pos.z *= radialExpand + lobes + secondary;
    pos.y += cos(uTime * 1.85) * 0.08 - pow(progress, 1.8) * pulse * 0.06;

    // Gentle hydrodynamic sway from pointer inertia
    pos.x += uPointer.x * 0.09 * progress;
    pos.z -= uPointer.y * 0.07 * progress;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vProgress = progress;
    vAngle = angle;
    vPulse = pulse;

    gl_Position = projectionMatrix * mvPos;
  }
`;

const BELL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vProgress;
  varying float vAngle;
  varying float vPulse;

  void main() {
    float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndotv, 2.15);

    // Deep cosmic indigo-violet to electric blue core palette
    vec3 deepIndigo = vec3(0.08, 0.07, 0.30);
    vec3 cobalt = vec3(0.11, 0.34, 0.92);
    vec3 electricCyan = vec3(0.22, 0.78, 0.99);
    vec3 bioWhite = vec3(0.86, 0.97, 1.0);

    // 24 luminous bifurcating radial canals & micro filaments
    float radialPrimary = pow(abs(cos(vAngle * 12.0 + sin(vProgress * 6.5) * 0.45)), 8.0);
    float radialFine = pow(abs(sin(vAngle * 24.0 - cos(vProgress * 9.0) * 0.3)), 14.0) * 0.65;
    float veins = (radialPrimary + radialFine) * smoothstep(0.06, 0.85, vProgress);

    // Traveling bio-wave down dome
    float wavePulse = 0.5 + 0.5 * sin(vProgress * 12.0 - uTime * 3.4);
    float rimGlow = smoothstep(0.76, 1.0, vProgress) * (0.75 + 0.25 * sin(vAngle * 16.0));

    vec3 col = mix(deepIndigo, cobalt, smoothstep(0.0, 0.75, vProgress));
    col = mix(col, electricCyan, fresnel * 0.82);
    col += electricCyan * veins * (0.65 + 0.45 * wavePulse);
    col += bioWhite * rimGlow * 1.15;
    col += electricCyan * smoothstep(0.65, 1.0, fresnel) * 0.65;

    // Organ inner luminance boost near apex
    float crownOrganGlow = smoothstep(0.45, 0.0, vProgress) * (0.45 + 0.2 * vPulse);
    col += mix(cobalt, bioWhite, 0.45) * crownOrganGlow * 0.7;

    float alpha = clamp(
      0.24 + fresnel * 0.72 + veins * 0.48 + rimGlow * 0.62,
      0.14,
      0.95
    );

    gl_FragColor = vec4(col, alpha);
  }
`;

const TENTACLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  attribute float aAlong;
  attribute float aSeed;
  attribute vec2 aAnchor;
  varying float vAlong;
  varying float vSeed;

  void main() {
    vec3 pos = position;
    float bellPulse = sin(uTime * 1.85 - 2.9);

    // Keep root synced to pulsing umbrella margin
    float rootScale = 1.0 + bellPulse * 0.14;
    vec2 radialDir = normalize(aAnchor + vec2(0.0001));
    pos.x += radialDir.x * (rootScale - 1.0) * 0.88 * (1.0 - aAlong * 0.55);
    pos.z += radialDir.y * (rootScale - 1.0) * 0.88 * (1.0 - aAlong * 0.55);

    // Natural multi-harmonic fluid undulation inside the glass sphere
    float swayAmp = pow(aAlong, 1.25) * 0.34;
    float waveA = sin(uTime * 2.1 - aAlong * 5.2 + aSeed * 6.2831);
    float waveB = cos(uTime * 1.45 - aAlong * 3.7 + aSeed * 9.1);

    pos.x += waveA * swayAmp + uPointer.x * 0.22 * aAlong;
    pos.z += waveB * swayAmp - uPointer.y * 0.18 * aAlong;
    pos.y += cos(uTime * 1.85) * 0.075 - bellPulse * 0.055 * (1.0 - aAlong);

    // Soft spherical boundary guard (radius <= 2.12 inside 2.35 crystal sphere)
    vec3 rel = pos - vec3(0.0, 0.05, 0.0);
    float dist = length(rel);
    if (dist > 2.08) {
      pos = vec3(0.0, 0.05, 0.0) + normalize(rel) * 2.08;
    }

    vAlong = aAlong;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TENTACLE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying float vAlong;
  varying float vSeed;

  void main() {
    float spark = 0.5 + 0.5 * sin(uTime * 3.8 - vAlong * 10.0 + vSeed * 12.0);
    vec3 bioWhite = vec3(0.88, 0.98, 1.0);
    vec3 cyan = vec3(0.22, 0.82, 1.0);
    vec3 cobalt = vec3(0.16, 0.39, 0.98);
    vec3 deepViolet = vec3(0.32, 0.24, 0.78);

    vec3 col = mix(bioWhite, cyan, smoothstep(0.0, 0.28, vAlong));
    col = mix(col, cobalt, smoothstep(0.28, 0.72, vAlong));
    col = mix(col, deepViolet, smoothstep(0.72, 1.0, vAlong));
    col += cyan * spark * 0.55 * (1.0 - vAlong * 0.45);

    float alpha = (1.0 - smoothstep(0.72, 1.0, vAlong)) * (0.62 + 0.35 * spark);
    gl_FragColor = vec4(col, alpha);
  }
`;

const GLASS_RIM_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const GLASS_RIM_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float rim = pow(1.0 - ndotv, 3.8);

    // Overhead & upper-left studio caustic specular highlights
    vec3 light1 = normalize(vec3(-0.48, 0.72, 0.5));
    vec3 half1 = normalize(light1 + V);
    float spec1 = pow(max(dot(N, half1), 0.0), 96.0);

    vec3 light2 = normalize(vec3(0.6, -0.55, 0.4));
    vec3 half2 = normalize(light2 + V);
    float spec2 = pow(max(dot(N, half2), 0.0), 42.0);

    vec3 col = vec3(0.35, 0.82, 1.0) * rim * 0.85;
    col += vec3(0.95, 0.99, 1.0) * spec1 * 1.15;
    col += vec3(0.22, 0.62, 0.98) * spec2 * 0.45;

    float alpha = clamp(rim * 0.58 + spec1 * 0.85 + spec2 * 0.35, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

const PARTICLES_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  attribute float aPhase;
  attribute float aScale;
  varying float vPhase;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.65 + aPhase) * 0.16;
    pos.x += cos(uTime * 0.45 + aPhase * 1.3) * 0.11;
    pos.z += sin(uTime * 0.5 + aPhase * 0.8) * 0.11;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (210.0 / -mvPos.z);
    vPhase = aPhase;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLES_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying float vPhase;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.2);
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + vPhase * 5.0);
    vec3 col = mix(vec3(0.25, 0.72, 1.0), vec3(0.88, 0.98, 1.0), glow);
    gl_FragColor = vec4(col, glow * twinkle * 0.85);
  }
`;

function createTentacleMergedGeometry(
  strandCount: number,
  segments: number,
  isOralArm: boolean
): THREE.BufferGeometry {
  const positions: number[] = [];
  const alongArr: number[] = [];
  const seedArr: number[] = [];
  const anchorArr: number[] = [];
  const indices: number[] = [];

  const radialSides = isOralArm ? 5 : 4;
  let vertexCursor = 0;

  for (let s = 0; s < strandCount; s++) {
    const seed = s / strandCount;
    const angle = (s / strandCount) * Math.PI * 2 + (isOralArm ? 0.35 : (s % 2) * 0.12);
    const radius = isOralArm
      ? 0.22 + (s % 2) * 0.08
      : 0.72 + (s % 3) * 0.1;
    const anchorX = Math.cos(angle) * radius;
    const anchorZ = Math.sin(angle) * radius;
    const startY = isOralArm ? 0.42 : 0.18;
    const totalLength = isOralArm ? 1.85 : 1.7 + (s % 4) * 0.14;
    const baseThick = isOralArm ? 0.068 : 0.017;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const y = startY - t * totalLength;
      const inwardCurve = isOralArm
        ? Math.sin(t * Math.PI * 2.4 + seed * 6.0) * (0.14 * t)
        : -t * 0.22 * radius + Math.sin(t * 4.5 + s) * 0.06;

      const cx = anchorX + Math.cos(angle) * inwardCurve;
      const cz = anchorZ + Math.sin(angle) * inwardCurve;
      const ruffle = isOralArm ? 1 + Math.sin(t * 18.0 + s) * 0.35 : 1.0;
      const r = Math.max(0.0025, baseThick * (1 - t * 0.82) * ruffle);

      for (let side = 0; side < radialSides; side++) {
        const theta = (side / radialSides) * Math.PI * 2;
        positions.push(cx + Math.cos(theta) * r, y, cz + Math.sin(theta) * r);
        alongArr.push(t);
        seedArr.push(seed);
        anchorArr.push(anchorX, anchorZ);
      }

      if (i < segments) {
        const rowA = vertexCursor + i * radialSides;
        const rowB = vertexCursor + (i + 1) * radialSides;
        for (let side = 0; side < radialSides; side++) {
          const next = (side + 1) % radialSides;
          indices.push(rowA + side, rowB + side, rowA + next);
          indices.push(rowA + next, rowB + side, rowB + next);
        }
      }
    }

    vertexCursor += (segments + 1) * radialSides;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aAlong', new THREE.Float32BufferAttribute(alongArr, 1));
  geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seedArr, 1));
  geo.setAttribute('aAnchor', new THREE.Float32BufferAttribute(anchorArr, 2));
  geo.setIndex(indices);
  return geo;
}

function JellyfishInsideGlass({ isMobile }: { isMobile: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const jellyRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  const bellGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.02, 72, 42, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const flattenFactor = y > 0 ? Math.pow(y / 1.02, 0.88) * 0.94 : y;
      pos.setXYZ(i, x * 1.06, flattenFactor, z * 1.06);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const oralArmsGeo = useMemo(() => createTentacleMergedGeometry(5, 28, true), []);
  const outerTentaclesGeo = useMemo(() => createTentacleMergedGeometry(22, 32, false), []);

  const bellUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const tentacleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const particlesGeo = useMemo(() => {
    const count = isMobile ? 75 : 165;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribute deterministically inside and slightly around glass sphere
      const u = ((i * 73) % 1000) / 1000;
      const v = ((i * 197) % 1000) / 1000;
      const w = ((i * 313) % 1000) / 1000;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const radius = 0.6 + Math.cbrt(w) * 1.95;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      phases[i] = u * Math.PI * 2;
      scales[i] = 0.7 + v * 1.5;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    return geo;
  }, [isMobile]);

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    bellUniforms.uTime.value = t;
    tentacleUniforms.uTime.value = t;
    particleUniforms.uTime.value = t;

    bellUniforms.uPointer.value.lerp(state.pointer, 0.06);
    tentacleUniforms.uPointer.value.lerp(state.pointer, 0.06);

    if (jellyRef.current) {
      jellyRef.current.rotation.y += delta * 0.14;
      jellyRef.current.position.y = 0.28 + Math.sin(t * 0.9) * 0.06;
    }

    if (rootRef.current) {
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.18 + 0.08,
        0.04
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        state.pointer.x * 0.15,
        0.04
      );
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 2.6 + Math.sin(t * 1.85) * 0.85;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Bioluminescent Jellyfish Specimen Centered Inside Sphere */}
      <group ref={jellyRef} position={[0, 0.28, 0]}>
        <pointLight ref={coreLightRef} position={[0, 0.35, 0]} color="#38BDF8" distance={7} intensity={2.8} />

        {/* Outer Sculpted Bioluminescent Bell */}
        <mesh geometry={bellGeo}>
          <shaderMaterial
            vertexShader={BELL_VERTEX_SHADER}
            fragmentShader={BELL_FRAGMENT_SHADER}
            uniforms={bellUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Inner Translucent Gonad / Crown Organ Lobes */}
        {[0, 1, 2, 3].map((idx) => {
          const ang = (idx * Math.PI) / 2 + Math.PI / 4;
          return (
            <mesh
              key={idx}
              position={[Math.cos(ang) * 0.26, 0.5, Math.sin(ang) * 0.26]}
              rotation={[0.25, ang, 0]}
            >
              <torusGeometry args={[0.14, 0.042, 12, 24, Math.PI]} />
              <meshStandardMaterial
                color="#E0F2FE"
                emissive="#38BDF8"
                emissiveIntensity={1.6}
                transparent
                opacity={0.75}
                roughness={0.2}
              />
            </mesh>
          );
        })}

        {/* Inner Subumbrella Core Cushion */}
        <mesh position={[0, 0.44, 0]} scale={[1, 0.58, 1]}>
          <sphereGeometry args={[0.62, 32, 24]} />
          <meshStandardMaterial
            color="#1E40AF"
            emissive="#2563EB"
            emissiveIntensity={0.95}
            transparent
            opacity={0.24}
            depthWrite={false}
          />
        </mesh>

        {/* Ruffled Central Oral Arms */}
        <mesh geometry={oralArmsGeo}>
          <shaderMaterial
            vertexShader={TENTACLE_VERTEX_SHADER}
            fragmentShader={TENTACLE_FRAGMENT_SHADER}
            uniforms={tentacleUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Flowing Marginal Tentacles */}
        <mesh geometry={outerTentaclesGeo}>
          <shaderMaterial
            vertexShader={TENTACLE_VERTEX_SHADER}
            fragmentShader={TENTACLE_FRAGMENT_SHADER}
            uniforms={tentacleUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Internal Bioluminescent Particle Field */}
      <points geometry={particlesGeo}>
        <shaderMaterial
          vertexShader={PARTICLES_VERTEX_SHADER}
          fragmentShader={PARTICLES_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Transparent Borosilicate Glass Sphere Containment */}
      <mesh renderOrder={10}>
        <sphereGeometry args={[2.35, 64, 64]} />
        <meshPhysicalMaterial
          color="#DBEAFE"
          transparent
          opacity={0.14}
          roughness={0.04}
          metalness={0.06}
          ior={1.48}
          reflectivity={0.92}
          clearcoat={1}
          clearcoatRoughness={0.03}
          iridescence={0.65}
          depthWrite={false}
        />
      </mesh>

      {/* Fresnel Glass Caustic Rim Shell */}
      <mesh renderOrder={11}>
        <sphereGeometry args={[2.365, 64, 64]} />
        <shaderMaterial
          vertexShader={GLASS_RIM_VERTEX_SHADER}
          fragmentShader={GLASS_RIM_FRAGMENT_SHADER}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Sparkles
        count={isMobile ? 20 : 44}
        scale={5.4}
        size={1.9}
        speed={0.28}
        opacity={0.5}
        color="#38BDF8"
      />
    </group>
  );
}

export default function JellyfishSphereInner({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.5]}
      camera={{ position: [0, 0.15, 6.25], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <StudioLighting variant="abyssal" />
      <JellyfishInsideGlass isMobile={isMobile} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.45}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
      />
    </Canvas>
  );
}
