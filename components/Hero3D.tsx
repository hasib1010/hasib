"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1, 32, 32]}>
        <MeshDistortMaterial
          color="#6366f1"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      <pointLight position={[2, 2, 2]} intensity={1} color="#818cf8" />
      <pointLight position={[-2, -2, -2]} intensity={0.5} color="#c084fc" />
    </Float>
  );
}

function Hero3DScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 50 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.3} />
      <Suspense fallback={null}>
        <AnimatedSphere />
      </Suspense>
    </Canvas>
  );
}

export default function Hero3D() {
  return (
    <div 
      className="hero-3d" 
      style={{
        position: "absolute",
        right: "5%",
        top: "50%",
        transform: "translateY(-50%)",
        width: "400px",
        height: "400px",
        opacity: 0.6,
        pointerEvents: "none",
      }}
    >
      <Hero3DScene />
    </div>
  );
}
