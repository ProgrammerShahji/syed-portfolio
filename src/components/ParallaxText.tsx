"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function ParallaxText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".pt-inner", { xPercent: 5 }, { xPercent: -45, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: ref });
  return <div ref={ref} className={`overflow-hidden ${className}`} aria-hidden="true"><div className="pt-inner display whitespace-nowrap">{text} {text} {text}</div></div>;
}
