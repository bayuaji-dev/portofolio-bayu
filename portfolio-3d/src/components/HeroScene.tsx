"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function Sculpture({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;

    if (groupRef.current) {
      // Smooth mouse parallax + scroll shift
      const targetX = state.pointer.x * 0.45 + 1.15 - s * 0.9;
      const targetY = state.pointer.y * 0.35 - s * 0.65;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        delta * 3.2
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        delta * 3.2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.45 + s * 1.1,
        delta * 2.4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.35 + s * 0.3,
        delta * 2.4
      );
      const scaleTarget = 1 - s * 0.22;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, scaleTarget, delta * 3)
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.14;
      knotRef.current.rotation.y = t * 0.2;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = -t * 0.22;
      coreRef.current.rotation.z = t * 0.18;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.16;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[1.15, 0, 0]}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Outer sculptural twisted torus knot — liquid obsidian chrome */}
        <mesh ref={knotRef} scale={1.15}>
          <torusKnotGeometry args={[1.05, 0.24, 180, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#18181b"
            metalness={0.96}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={1}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Inner floating champagne metallic icosahedron */}
        <mesh ref={coreRef} scale={0.58}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.92}
            roughness={0.18}
            clearcoat={0.9}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Delicate orbiting hairline rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.009, 16, 120]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.95}
            roughness={0.2}
            transparent
            opacity={0.55}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.55, 0.4, Math.PI / 3]}>
          <torusGeometry args={[2.45, 0.006, 16, 120]} />
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.9}
            roughness={0.25}
            transparent
            opacity={0.32}
          />
        </mesh>
      </Float>

      <Sparkles
        count={42}
        scale={5.2}
        size={1.4}
        speed={0.28}
        opacity={0.38}
        color="#E6D08B"
      />
    </group>
  );
}

export function HeroScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [ready, setReady] = useState(false);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    setReady(true);
    window.addEventListener("resize", check);

    const onScroll = () => {
      const ratio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
      scrollProgress.current = ratio;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Clean lightweight fallback for mobile devices
  if (!ready || isMobile) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute right-[-20%] top-[12%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(212,175,55,0.06)_45%,transparent_70%)] blur-2xl" />
        <div className="absolute right-[8%] top-[20%] h-[220px] w-[220px] rounded-full border border-[#D4AF37]/25" />
        <div className="absolute right-[14%] top-[24%] h-[160px] w-[160px] rounded-full border border-[#FAFAFA]/10" />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.8], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[6, 6, 6]} intensity={1.8} color="#FAFAFA" />
        <directionalLight position={[-6, -4, -3]} intensity={0.9} color="#D4AF37" />
        <pointLight position={[2, 0, 3]} intensity={1.1} color="#E6D08B" />

        {/* Studio procedural environment lighting */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 6, 4]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[14, 4, 1]}
            color="#FAFAFA"
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            position={[-6, 2, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={6}
            color="#D4AF37"
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[6, -3, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[10, 4, 1]}
            color="#E2E8F0"
          />
        </Environment>

        <Sculpture scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
