"use client";
import { useEffect, useRef } from "react";

type Variant = "up" | "left" | "right" | "zoom" | "blur";

/** Fades/slides its children in the first time they scroll into view. */
export default function Reveal({ children, delay = 0, className = "", variant = "up" }: { children: React.ReactNode; delay?: number; className?: string; variant?: Variant }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} data-v={variant} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
