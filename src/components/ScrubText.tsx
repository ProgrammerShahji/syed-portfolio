"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".sw", { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 50%", scrub: true } });
    });
  }, { scope: ref });
  return <p ref={ref} className={className}>{text.split(" ").map((w, i) => <span key={i} className="sw inline-block mr-[0.25em]">{w}</span>)}</p>;
}
