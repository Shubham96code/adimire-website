'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSculptureProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isLowEnd: boolean;
}

/**
 * Single stylized iridescent glass centerpiece ("pelagic glass fish") that floats
 * gently and follows a smooth scroll choreography across Homepage zones.
 *
 * Optional GLB swap: To replace with a CC0 compressed Draco `.glb` model later,
 * place your asset at `public/models/hero-object.glb` (<= 1.5 MB) and load via
 * `useGLTF('/models/hero-object.glb')` inside this component.
 */
export default function HeroSculpture({
  scrollRef,
  pointerRef,
  isLowEnd,
}: HeroSculptureProps) {
  const scrollPathRef = useRef<THREE.Group>(null);
  const tailGroupRef = useRef<THREE.Group>(null);
  const smoothScroll = useRef(0);

  // Hydrodynamic teardrop torso built via LatheGeometry rotated along X axis
  const bodyGeometry = useMemo(() => {
    const profile: THREE.Vector2[] = [];
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 = nose, 1 = tail peduncle
      const y = (0.5 - t) * 2.15; // Lathe axis length
      const r =
        t < 0.35
          ? Math.sin((t / 0.35) * (Math.PI / 2)) * 0.56
          : Math.pow(Math.max(0, 1 - (t - 0.35) / 0.65), 1.35) * 0.56;
      profile.push(new THREE.Vector2(Math.max(0.008, r), y));
    }
    const geo = new THREE.LatheGeometry(profile, 44);
    // Align forward snout towards +X / slightly towards viewer
    geo.rotateZ(-Math.PI / 2);
    geo.scale(1.12, 1.0, 0.72);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Swept crescent caudal (tail) fin geometry
  const tailFinGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.08);
    shape.bezierCurveTo(-0.35, 0.58, -0.78, 0.78, -0.92, 0.68);
    shape.bezierCurveTo(-0.55, 0.25, -0.52, -0.25, -0.92, -0.68);
    shape.bezierCurveTo(-0.78, -0.78, -0.35, -0.58, 0, -0.08);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  // Gracefully curved dorsal crest fin
  const dorsalFinGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.42, 0);
    shape.bezierCurveTo(-0.2, 0.52, 0.25, 0.48, 0.48, 0.02);
    shape.lineTo(-0.42, 0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -0.012);
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, delta * 4.5)
    );
    const s = smoothScroll.current;

    if (scrollPathRef.current) {
      // Smooth keyframe spline across Hero (0), Services (0.38), Solutions (0.68), Underwater CTA (0.95)
      let targetX = 1.65;
      let targetY = 0.1;
      let targetZ = 0.3;
      let targetScale = 1.12;
      let targetRotY = -0.55;

      if (s < 0.36) {
        const k = THREE.MathUtils.smoothstep(s, 0.0, 0.36);
        targetX = THREE.MathUtils.lerp(1.65, -1.75, k);
        targetY = THREE.MathUtils.lerp(0.12, 0.18, k);
        targetZ = THREE.MathUtils.lerp(0.3, -0.2, k);
        targetScale = THREE.MathUtils.lerp(1.12, 0.88, k);
        targetRotY = THREE.MathUtils.lerp(-0.55, 0.65, k);
      } else if (s < 0.72) {
        const k = THREE.MathUtils.smoothstep(s, 0.36, 0.72);
        targetX = THREE.MathUtils.lerp(-1.75, 1.55, k);
        targetY = THREE.MathUtils.lerp(0.18, -0.1, k);
        targetZ = THREE.MathUtils.lerp(-0.2, -0.35, k);
        targetScale = THREE.MathUtils.lerp(0.88, 0.82, k);
        targetRotY = THREE.MathUtils.lerp(0.65, -0.72, k);
      } else {
        const k = THREE.MathUtils.smoothstep(s, 0.72, 1.0);
        targetX = THREE.MathUtils.lerp(1.55, 0.0, k);
        targetY = THREE.MathUtils.lerp(-0.1, 0.55, k);
        targetZ = THREE.MathUtils.lerp(-0.35, -0.25, k);
        targetScale = THREE.MathUtils.lerp(0.82, 1.04, k);
        targetRotY = THREE.MathUtils.lerp(-0.72, -0.25, k);
      }

      // Gentle cursor parallax layered softly onto scroll trajectory
      const px = pointerRef.current.x * 0.28;
      const py = pointerRef.current.y * 0.18;

      scrollPathRef.current.position.set(targetX + px, targetY + py, targetZ);
      scrollPathRef.current.scale.setScalar(targetScale);
      scrollPathRef.current.rotation.y = targetRotY + pointerRef.current.x * 0.22;
      scrollPathRef.current.rotation.x = pointerRef.current.y * 0.14 + Math.sin(t * 0.7) * 0.04;
      scrollPathRef.current.rotation.z = Math.cos(t * 0.5) * 0.04;
    }

    if (tailGroupRef.current) {
      tailGroupRef.current.rotation.y = Math.sin(t * 2.2) * 0.24;
    }
  });

  const renderGlassMaterial = (isFin = false) =>
    isLowEnd ? (
      <meshPhysicalMaterial
        color={isFin ? '#E0F2FE' : '#F3E8FF'}
        emissive="#38BDF8"
        emissiveIntensity={isFin ? 0.22 : 0.14}
        transparent
        opacity={isFin ? 0.42 : 0.62}
        roughness={0.08}
        metalness={0.08}
        clearcoat={1}
        clearcoatRoughness={0.04}
        iridescence={0.85}
        iridescenceIOR={1.36}
        side={isFin ? THREE.DoubleSide : THREE.FrontSide}
      />
    ) : (
      <meshPhysicalMaterial
        color={isFin ? '#BAE6FD' : '#F5F3FF'}
        emissive="#60A5FA"
        emissiveIntensity={isFin ? 0.14 : 0.08}
        transmission={0.88}
        thickness={isFin ? 0.25 : 0.95}
        ior={1.45}
        roughness={0.05}
        metalness={0.02}
        clearcoat={1}
        clearcoatRoughness={0.03}
        iridescence={1.0}
        iridescenceIOR={1.4}
        attenuationColor="#A5B4FC"
        attenuationDistance={1.9}
        side={isFin ? THREE.DoubleSide : THREE.FrontSide}
      />
    );

  return (
    <group ref={scrollPathRef}>
      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.38}>
        <group>
          {/* Main Iridescent Glass Body */}
          <mesh geometry={bodyGeometry}>
            {renderGlassMaterial(false)}
          </mesh>

          {/* Subtle Inner Pearl Core Glow */}
          <mesh scale={[0.72, 0.34, 0.26]} position={[0.15, 0, 0]}>
            <sphereGeometry args={[0.7, 24, 24]} />
            <meshStandardMaterial
              color="#E0F2FE"
              emissive="#38BDF8"
              emissiveIntensity={0.65}
              transparent
              opacity={0.28}
            />
          </mesh>

          {/* Dorsal Crest Fin */}
          <mesh geometry={dorsalFinGeometry} position={[-0.08, 0.42, 0]}>
            {renderGlassMaterial(true)}
          </mesh>

          {/* Left & Right Pectoral Fins */}
          <mesh
            geometry={dorsalFinGeometry}
            position={[0.18, -0.18, 0.34]}
            rotation={[1.05, 0.2, -0.25]}
            scale={0.72}
          >
            {renderGlassMaterial(true)}
          </mesh>
          <mesh
            geometry={dorsalFinGeometry}
            position={[0.18, -0.18, -0.34]}
            rotation={[-1.05, -0.2, -0.25]}
            scale={0.72}
          >
            {renderGlassMaterial(true)}
          </mesh>

          {/* Articulated Sweeping Caudal Tail Fin */}
          <group ref={tailGroupRef} position={[-1.28, 0, 0]}>
            <mesh geometry={tailFinGeometry}>
              {renderGlassMaterial(true)}
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  );
}
