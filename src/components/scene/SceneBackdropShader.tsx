'use client';

import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uInnerMode;
  uniform vec2 uPointer;
  varying vec2 vUv;

  vec3 renderPastelHero(vec2 uv) {
    // 1. Pastel Dreamscape: lavender/pink sky, layered gradient dunes, glossy water & haze
    vec3 skyTop = vec3(0.74, 0.72, 0.96);      // soft lavender
    vec3 skyMid = vec3(0.89, 0.80, 0.96);      // pearlescent lilac
    vec3 skyLow = vec3(0.98, 0.81, 0.89);      // blush rose mist

    vec3 sky = mix(skyLow, skyMid, smoothstep(0.36, 0.68, uv.y));
    sky = mix(sky, skyTop, smoothstep(0.66, 1.0, uv.y));

    // Rolling gradient dunes near horizon
    float ridgeBack = 0.42 + 0.045 * sin(uv.x * 3.1 + 0.6 + uPointer.x * 0.12)
                           + 0.018 * cos(uv.x * 7.0);
    float ridgeFront = 0.36 + 0.036 * sin(uv.x * 4.4 + 2.2 + uPointer.x * 0.18);

    float inBackDune = 1.0 - smoothstep(ridgeBack - 0.015, ridgeBack + 0.015, uv.y);
    float inFrontDune = 1.0 - smoothstep(ridgeFront - 0.012, ridgeFront + 0.012, uv.y);

    vec3 backDuneCol = mix(vec3(0.84, 0.71, 0.94), vec3(0.94, 0.74, 0.88), uv.x * 0.8);
    vec3 frontDuneCol = mix(vec3(0.68, 0.59, 0.89), vec3(0.86, 0.64, 0.84), uv.x);

    vec3 col = mix(sky, backDuneCol, inBackDune * step(0.34, uv.y));
    col = mix(col, frontDuneCol, inFrontDune * step(0.30, uv.y));

    // Glossy reflective water lower plane (y < 0.34)
    float waterMask = 1.0 - smoothstep(0.31, 0.34, uv.y);
    float ripple = sin(uv.y * 95.0 - uTime * 1.4 + sin(uv.x * 14.0) * 1.6) * 0.5 + 0.5;
    vec3 waterBase = mix(vec3(0.18, 0.23, 0.44), vec3(0.68, 0.72, 0.94), smoothstep(0.0, 0.34, uv.y));
    float specBand = exp(-pow((uv.x - (0.62 + uPointer.x * 0.08)) * 3.2, 2.0)) * ripple * 0.24;
    vec3 water = waterBase + vec3(0.98, 0.88, 0.96) * specBand;
    col = mix(col, water, waterMask);

    // Horizon atmospheric haze
    float haze = exp(-pow((uv.y - 0.36) * 7.5, 2.0));
    col = mix(col, vec3(0.96, 0.91, 0.98), haze * 0.38);

    return col;
  }

  vec3 renderDeepServices(vec2 uv) {
    // 2. Services & Process: deep navy (#0A1628 to near-black) + soft glowing blue & cyan light
    vec3 topCol = vec3(0.039, 0.086, 0.157);   // #0A1628
    vec3 botCol = vec3(0.012, 0.022, 0.048);   // near-black navy
    vec3 col = mix(botCol, topCol, uv.y);

    vec2 pBlue = vec2(0.26 + sin(uTime * 0.2) * 0.04 + uPointer.x * 0.05, 0.62);
    vec2 pCyan = vec2(0.76 - cos(uTime * 0.18) * 0.04 - uPointer.x * 0.04, 0.34);

    float dBlue = length((uv - pBlue) * vec2(1.0, 1.3));
    float dCyan = length((uv - pCyan) * vec2(1.0, 1.3));

    col += vec3(0.11, 0.35, 0.88) * exp(-dBlue * dBlue * 4.5) * 0.42;
    col += vec3(0.05, 0.68, 0.88) * exp(-dCyan * dCyan * 5.2) * 0.32;
    return col;
  }

  vec3 renderVolumetricDark(vec2 uv) {
    // 3. Solutions & Portfolio: dark obsidian + subtle diagonal volumetric light rays
    vec3 col = mix(vec3(0.015, 0.024, 0.055), vec3(0.035, 0.068, 0.14), uv.y);

    float rayCoord = uv.x * 1.2 + uv.y * 0.65;
    float rayA = pow(max(0.0, sin(rayCoord * 7.5 + uTime * 0.22)), 6.0);
    float rayB = pow(max(0.0, cos(rayCoord * 4.2 - uTime * 0.15)), 5.0);
    float rayMask = smoothstep(0.1, 0.95, uv.y);

    col += vec3(0.15, 0.44, 0.95) * rayA * rayMask * 0.20;
    col += vec3(0.14, 0.78, 0.94) * rayB * rayMask * 0.14;
    return col;
  }

  vec3 renderUnderwaterCta(vec2 uv) {
    // 4. Final CTA & Footer: underwater teal & blue water, descending light shafts, coral-pink silhouettes
    vec3 deepAbyss = vec3(0.014, 0.078, 0.135);
    vec3 midTeal = vec3(0.042, 0.255, 0.365);
    vec3 surfaceAzure = vec3(0.095, 0.44, 0.60);

    vec3 col = mix(deepAbyss, midTeal, smoothstep(0.05, 0.68, uv.y));
    col = mix(col, surfaceAzure, smoothstep(0.65, 1.0, uv.y));

    // Sunlit descending diagonal water light shafts
    float shaftAngle = uv.x * 1.45 - (1.0 - uv.y) * 0.42;
    float shafts = pow(max(0.0, sin(shaftAngle * 11.0 + uTime * 0.35)), 4.0) * 0.65
                 + pow(max(0.0, sin(shaftAngle * 6.0 - uTime * 0.2)), 5.0) * 0.5;
    float topAtten = smoothstep(0.12, 0.95, uv.y);
    col += vec3(0.32, 0.85, 0.96) * shafts * topAtten * 0.28;

    // Layered soft coral-pink seabed coral silhouettes along bottom
    float coralHeightA = 0.08 + 0.055 * max(0.0, sin(uv.x * 18.0 + uTime * 0.3))
                              + 0.03 * cos(uv.x * 31.0);
    float coralHeightB = 0.05 + 0.045 * max(0.0, sin(uv.x * 26.0 + 1.4));

    float inCoralBack = 1.0 - smoothstep(coralHeightA - 0.012, coralHeightA + 0.012, uv.y);
    float inCoralFront = 1.0 - smoothstep(coralHeightB - 0.01, coralHeightB + 0.01, uv.y);

    vec3 coralSoft = mix(vec3(0.55, 0.20, 0.42), vec3(0.95, 0.48, 0.69), 0.55);
    vec3 coralDark = mix(vec3(0.28, 0.10, 0.26), vec3(0.76, 0.32, 0.55), 0.45);

    col = mix(col, coralSoft * 0.65, inCoralBack * 0.85);
    col = mix(col, coralDark * 0.72, inCoralFront * 0.92);

    return col;
  }

  void main() {
    if (uInnerMode > 0.5) {
      // Calmer deep atmospheric backdrop for inner pages so long text & forms stay crystal clear
      vec3 innerCol = mix(renderDeepServices(vUv), renderVolumetricDark(vUv), 0.42);
      gl_FragColor = vec4(innerCol, 1.0);
      return;
    }

    vec3 z1 = renderPastelHero(vUv);
    vec3 z2 = renderDeepServices(vUv);
    vec3 z3 = renderVolumetricDark(vUv);
    vec3 z4 = renderUnderwaterCta(vUv);

    float w12 = smoothstep(0.03, 0.14, uScroll);
    float w23 = smoothstep(0.40, 0.58, uScroll);
    float w34 = smoothstep(0.74, 0.90, uScroll);

    vec3 col = mix(z1, z2, w12);
    col = mix(col, z3, w23);
    col = mix(col, z4, w34);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface SceneBackdropShaderProps {
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  mode: 'home' | 'inner';
}

export default function SceneBackdropShader({
  scrollRef,
  pointerRef,
  mode,
}: SceneBackdropShaderProps) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uInnerMode: { value: mode === 'inner' ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
    uniforms.uInnerMode.value = mode === 'inner' ? 1 : 0;
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollRef.current,
      0.08
    );
    uniforms.uPointer.value.x = THREE.MathUtils.lerp(
      uniforms.uPointer.value.x,
      pointerRef.current.x,
      0.06
    );
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(
      uniforms.uPointer.value.y,
      pointerRef.current.y,
      0.06
    );
  });

  return (
    <mesh renderOrder={-20} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={BACKDROP_VERTEX_SHADER}
        fragmentShader={BACKDROP_FRAGMENT_SHADER}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
