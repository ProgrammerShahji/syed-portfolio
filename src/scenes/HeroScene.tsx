"use client";
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
export default function HeroScene({ still = false }: { still?: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 45 }} aria-hidden="true">
      <ambientLight intensity={0.8} /><directionalLight position={[3, 4, 5]} intensity={2} />
      <Float speed={still ? 0 : 1.5} rotationIntensity={still ? 0 : 1.2} floatIntensity={still ? 0 : 1.2}>
        <mesh><torusKnotGeometry args={[1, 0.32, 128, 16]} /><meshStandardMaterial color="#ff4d1f" roughness={0.3} metalness={0.2} /></mesh>
      </Float>
    </Canvas>
  );
}
