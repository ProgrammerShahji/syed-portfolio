"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function Divider({ className = "bg-ink" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current, { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power4.inOut", scrollTrigger: { trigger: ref.current, start: "top 92%" } });
    });
  }, { scope: ref });
  return <div ref={ref} className={`h-[3px] w-full mb-8 ${className}`} aria-hidden="true" />;
}
