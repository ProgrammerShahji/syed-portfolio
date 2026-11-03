"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";
import type { Variant } from "@/scenes/SectionScene";
const Scene = dynamic(() => import("@/scenes/SectionScene"), { ssr: false });
// Mounts the WebGL canvas only while the section is near the viewport, so only 1-2 contexts run at once.
export default function SceneLayer({ variant, color, className = "" }: { variant: Variant; color: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [gl, setGl] = useState(false);
  useEffect(() => {
    try { setGl(!!document.createElement("canvas").getContext("webgl2")); } catch { setGl(false); }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} aria-hidden="true" className={`absolute inset-0 -z-10 pointer-events-none opacity-70 ${className}`}>{on && gl && !reduced && <Scene variant={variant} color={color} />}</div>;
}
