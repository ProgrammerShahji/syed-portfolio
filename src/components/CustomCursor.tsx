"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current; if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(el, { opacity: 1 });
      const x = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3" }); const y = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3" });
      const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); };
      const over = (e: MouseEvent) => gsap.to(el, { scale: (e.target as HTMLElement).closest("a,button") ? 3.2 : 1, duration: 0.3 });
      addEventListener("mousemove", move); addEventListener("mouseover", over);
      return () => { removeEventListener("mousemove", move); removeEventListener("mouseover", over); gsap.set(el, { opacity: 0 }); };
    });
  }, { scope: ref });
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[70] -ml-2 -mt-2 size-4 rounded-full bg-white mix-blend-difference opacity-0" />;
}
