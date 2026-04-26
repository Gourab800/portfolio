"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useTheme } from "next-themes";

function FloatingSphere({ isDark }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[2.5, 0, -1]}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color="#6366f1"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={isDark ? 0.85 : 0.35}
        />
      </mesh>
    </Float>
  );
}

function RotatingTorus({ isDark }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.5;
      ref.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.8}>
      <mesh ref={ref} position={[-2, 0.5, -2]}>
        <torusGeometry args={[0.8, 0.25, 16, 100]} />
        <meshStandardMaterial
          color="#8b5cf6"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={isDark ? 0.7 : 0.3}
        />
      </mesh>
    </Float>
  );
}

function SmallOrbs({ isDark }) {
  const positions = useMemo(() => [
    [3, 2, -3],
    [-3, -1.5, -2],
    [0, 2.5, -3],
    [-1, -2, -1],
  ], []);

  return positions.map((pos, i) => (
    <Float key={i} speed={1 + i * 0.3} floatIntensity={1.5}>
      <mesh position={pos}>
        <sphereGeometry args={[0.15 + i * 0.05, 16, 16]} />
        <meshStandardMaterial
          color={i % 2 === 0 ? "#22c55e" : "#06b6d4"}
          roughness={0}
          metalness={1}
          emissive={i % 2 === 0 ? "#22c55e" : "#06b6d4"}
          emissiveIntensity={isDark ? 0.5 : 0.3}
          transparent
          opacity={isDark ? 1 : 0.5}
        />
      </mesh>
    </Float>
  ));
}

function WireframeIcosahedron({ isDark }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.4;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    }
  });

  return (
    <Float speed={1} floatIntensity={0.5}>
      <mesh ref={ref} position={[-1.5, -1.5, -2]}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={isDark ? 0.4 : 0.2}
        />
      </mesh>
    </Float>
  );
}

export default function ThreeScene() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={isDark ? 0.5 : 0.8} />
      <pointLight position={[10, 10, 10]} intensity={isDark ? 1 : 0.6} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={isDark ? 0.5 : 0.3} color="#22c55e" />
      <spotLight position={[0, 5, 0]} intensity={isDark ? 0.8 : 0.4} color="#8b5cf6" />

      <FloatingSphere isDark={isDark} />
      <RotatingTorus isDark={isDark} />
      <SmallOrbs isDark={isDark} />
      <WireframeIcosahedron isDark={isDark} />
    </Canvas>
  );
}
