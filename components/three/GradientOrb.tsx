"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Orb() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.08;
    meshRef.current.rotation.y = t * 0.12;
    meshRef.current.position.y = Math.sin(t * 0.4) * 0.15;
  });

  return (
    <Sphere ref={meshRef} args={[1.15, 128, 128]}>
      <MeshDistortMaterial
        color="#5b8cff"
        attach="material"
        distort={0.55}
        speed={1.6}
        roughness={0.35}
        metalness={0.1}
        emissive="#a259ff"
        emissiveIntensity={0.4}
        transparent
        opacity={0.9}
      />
    </Sphere>
  );
}

export function GradientOrb() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#a259ff" />
        <pointLight position={[-5, -3, -5]} intensity={0.8} color="#4ee1ff" />
        <Orb />
      </Suspense>
    </Canvas>
  );
}
