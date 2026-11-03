"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
export default function VelocitySkew() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = gsap.utils.toArray<HTMLElement>(".marquee-wrap");
      const st = ScrollTrigger.create({ onUpdate: (s) => gsap.to(els, { skewX: gsap.utils.clamp(-10, 10, s.getVelocity() / -200), duration: 0.3, ease: "power3", overwrite: "auto" }) });
      const end = () => gsap.to(els, { skewX: 0, duration: 0.6, ease: "power3" });
      ScrollTrigger.addEventListener("scrollEnd", end);
      return () => { st.kill(); ScrollTrigger.removeEventListener("scrollEnd", end); gsap.set(els, { skewX: 0 }); };
    });
    return () => mm.revert();
  }, []);
  return null;
}
