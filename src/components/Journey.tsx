"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { journey } from "@/data/portfolio";
export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".j-line", { scaleY: 0, transformOrigin: "top", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 70%", scrub: true } });
      gsap.from(".j-item", { x: -50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    });
  }, { scope: ref });
  return (
    <ol ref={ref} className="relative mt-16 pl-6 md:pl-10 space-y-8 max-w-3xl">
      <span className="j-line absolute left-0 top-1 bottom-1 w-[3px] bg-ink" aria-hidden="true" />
      {journey.map((j) => (
        <li key={j.title} className="j-item">
          <p className="text-xs font-mono uppercase tracking-widest">{j.when} · {j.place}</p>
          <h3 className="display text-[clamp(1.4rem,3vw,2.2rem)] my-1">{j.title}</h3>
          <p className="font-bold">{j.org}</p><p className="opacity-80">{j.detail}</p>
        </li>
      ))}
    </ol>
  );
}
