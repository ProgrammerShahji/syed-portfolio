"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function Heading({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hd-w", { yPercent: 115, rotate: 5, duration: 1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } });
    });
  }, { scope: ref });
  return <h2 ref={ref} className={`display ${className}`}>{children.split(" ").map((w, i) => <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.2em] pb-[0.08em]"><span className="hd-w inline-block">{w}</span></span>)}</h2>;
}
