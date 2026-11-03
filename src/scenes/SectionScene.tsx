"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Group } from "three";
export type Variant = "particles" | "blob" | "rings" | "cubes";
const cubes: [number, number, number][] = [[-1.5, 1, 0], [1.4, 1.3, -1], [0.2, -1.2, 0.5], [-1.2, -1.6, -1], [2, -0.4, 0], [-0.2, 0.2, 1]];
function Content({ variant, color, coarse }: { variant: Variant; color: string; coarse: boolean }) {
  const g = useRef<Group>(null);
  const { viewport } = useThree();
  const pts = useMemo(() => { const a = new Float32Array((coarse ? 250 : 700) * 3); for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 6 : 14); return a; }, [coarse]);
  useFrame((s, d) => { const o = g.current; if (!o) return; o.rotation.y += d * 0.2; o.rotation.x = s.pointer.y * 0.3 + scrollY * 0.0008; o.position.y = Math.sin(s.clock.elapsedTime * 0.6) * 0.15; });
  return (
    <group ref={g} position={[variant === "particles" ? 0 : viewport.width * 0.25, 0, 0]}>
      {variant === "particles" && <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[pts, 3]} /></bufferGeometry><pointsMaterial size={0.045} color={color} sizeAttenuation /></points>}
      {variant === "blob" && <Float speed={2}><mesh><icosahedronGeometry args={[1.6, coarse ? 3 : 5]} /><MeshDistortMaterial color={color} distort={0.45} speed={2} roughness={0.3} /></mesh></Float>}
      {variant === "rings" && [1.2, 1.8, 2.4].map((r, i) => <mesh key={r} rotation={[i * 1.1, i * 0.7, 0]}><torusGeometry args={[r, 0.025, 8, 80]} /><meshBasicMaterial color={color} /></mesh>)}
      {variant === "cubes" && cubes.map((p, i) => <Float key={i} speed={1 + i * 0.3} rotationIntensity={2}><mesh position={p} scale={0.5 + (i % 3) * 0.2}><boxGeometry /><meshBasicMaterial color={color} wireframe /></mesh></Float>)}
    </group>
  );
}
export default function SectionScene({ variant, color }: { variant: Variant; color: string }) {
  const coarse = matchMedia("(pointer: coarse)").matches;
  return (
    <Canvas dpr={[1, coarse ? 1 : 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: !coarse, alpha: true }} eventSource={document.body} eventPrefix="client">
      <ambientLight intensity={1} /><directionalLight position={[3, 4, 5]} intensity={2} />
      <Content variant={variant} color={color} coarse={coarse} />
    </Canvas>
  );
}
