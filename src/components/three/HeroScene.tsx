"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useScroll } from "framer-motion";

function GoldenIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { scrollY } = useScroll();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.4;
    }
    
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      const isIntro = time < 2.0;

      if (isIntro) {
        // Intro phase: keep in center, spin rapidly
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, 0.05);
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.05);
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0, 0.05);
        
        groupRef.current.rotation.y += 0.04;
        groupRef.current.rotation.x += 0.02;
      } else {
        // Transition phase and Interactive mode
        const scrollPixels = scrollY.get();
        
        // Base position oscillates smoothly left/right and up/down as you scroll down the page
        const targetPosX = 3 * Math.cos(scrollPixels * 0.0012);
        const targetPosY = -0.5 + Math.sin(scrollPixels * 0.0012);
        const targetPosZ = -2 - (scrollPixels * 0.0005);

        // Smooth continuous rotation based on scroll depth
        const targetRotX = scrollPixels * 0.0005;
        const targetRotY = scrollPixels * 0.001;

        // Slower cinematic glide to final position for the first 1.5 seconds after intro
        const lerpSpeed = time < 3.5 ? 0.02 : 0.08;

        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosX, lerpSpeed);
        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, lerpSpeed);
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPosZ, lerpSpeed);

        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, lerpSpeed);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, lerpSpeed);
      }
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={groupRef} position={[0, 0, 0]}>
        <mesh ref={meshRef} scale={2}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#C9A84C"
            emissive="#8B7230"
            emissiveIntensity={0.2}
            roughness={0.25}
            metalness={0.9}
            distort={0.2}
            speed={1.5}
            transparent
            opacity={0.55}
          />
        </mesh>
        {/* Wireframe overlay for faceted look */}
        <mesh scale={2.05}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#C9A84C"
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C9A84C"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroScene() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          color="#ffffff"
        />
        <pointLight
          position={[-5, -5, 5]}
          intensity={0.8}
          color="#C9A84C"
        />

        {/* 3D Objects */}
        <GoldenIcosahedron />
        <FloatingParticles />

        {/* Star field */}
        <Stars
          radius={50}
          depth={50}
          count={1500}
          factor={3}
          saturation={0}
          fade
          speed={0.5}
        />
      </Canvas>
    </div>
  );
}
