'use client';

import React, { Suspense, useMemo } from 'react';
import { Center, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface GlbAssetProps {
  url: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

function LoadedGltf({ url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }: GlbAssetProps) {
  const gltf = useGLTF(url);

  const clonedScene = useMemo(() => {
    const copy = gltf.scene.clone(true);
    copy.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = false;
        node.receiveShadow = false;
      }
    });
    return copy;
  }, [gltf.scene]);

  return (
    <Center position={position}>
      <primitive object={clonedScene} scale={scale} rotation={rotation} />
    </Center>
  );
}

interface GlbModelLoaderProps extends GlbAssetProps {
  fallback?: React.ReactNode;
}

export default function GlbModelLoader({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fallback = null,
}: GlbModelLoaderProps) {
  return (
    <Suspense fallback={fallback}>
      <LoadedGltf url={url} scale={scale} position={position} rotation={rotation} />
    </Suspense>
  );
}
