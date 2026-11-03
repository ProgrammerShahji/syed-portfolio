"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/data/portfolio";
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.display = "none"; return; }
    const root = document.documentElement; root.style.overflow = "hidden";
    const n = { v: 0 }; const num = el.querySelector(".pl-n");
    gsap.timeline({ onComplete: () => { root.style.overflow = ""; el.style.display = "none"; } })
      .to(n, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => { if (num) num.textContent = String(Math.round(n.v)); } })
      .to(".pl-n", { yPercent: -120, opacity: 0, duration: 0.4 })
      .to(el, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.1");
  }, { scope: ref });
  return <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[80] bg-ink text-paper flex items-end justify-between p-6 md:p-12"><span className="display text-xl">{site.name}</span><span className="pl-n display text-[clamp(5rem,20vw,16rem)]">0</span></div>;
}
