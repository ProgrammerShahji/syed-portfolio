"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/types/portfolio";
export default function ProjectShowcase({ p, flip }: { p: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: ref.current, start: "top 70%" };
      gsap.from(".p-vis", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power4.inOut", scrollTrigger: st });
      gsap.from(".p-meta > *", { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, scrollTrigger: st });
    });
    // Desktop: pin the scene briefly while the media scales down (scroll-linked)
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".p-inner", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 8%", end: "+=45%", pin: true, scrub: true } });
    });
    // Fine pointers: subtle pointer parallax on the media
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const vis = ref.current?.querySelector<HTMLElement>(".p-vis"); const inner = ref.current?.querySelector(".p-inner");
      if (!vis || !inner) return;
      const x = gsap.quickTo(inner, "x", { duration: 0.8, ease: "power3" }); const y = gsap.quickTo(inner, "y", { duration: 0.8, ease: "power3" });
      gsap.set(vis, { transformPerspective: 900 }); const rx = gsap.quickTo(vis, "rotationX", { duration: 0.6, ease: "power3" }); const ry = gsap.quickTo(vis, "rotationY", { duration: 0.6, ease: "power3" });
      const move = (e: MouseEvent) => { const r = vis.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; x(px * -30); y(py * -30); rx(py * -8); ry(px * 8); };
      const leave = () => { x(0); y(0); rx(0); ry(0); };
      vis.addEventListener("mousemove", move); vis.addEventListener("mouseleave", leave);
      return () => { vis.removeEventListener("mousemove", move); vis.removeEventListener("mouseleave", leave); };
    });
  }, { scope: ref });
  return (
    <article ref={ref} className="grid md:grid-cols-12 gap-8 items-center">
      <div className={`p-vis relative md:col-span-7 aspect-[4/3] overflow-hidden ${flip ? "md:order-2" : ""}`} style={{ background: p.color }}>
        <div className="p-inner absolute inset-[-6%]">
          {p.video ? <video src={p.video} muted loop playsInline autoPlay preload="none" aria-label={`${p.name} preview`} className="size-full object-cover" />
            : p.image ? <Image src={p.image} alt={`${p.name} preview`} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" unoptimized={p.image.endsWith(".svg")} />
            : <div className="size-full flex items-center justify-center display text-[clamp(4rem,14vw,12rem)] text-paper/90" role="img" aria-label={`${p.name} placeholder`}>{p.name.split(" ").pop()}</div>}
        </div>
      </div>
      <div className="p-meta md:col-span-5 space-y-4">
        <p className="text-xs uppercase tracking-widest text-accent">{p.category}{p.year && ` — ${p.year}`}</p>
        <h3 className="display text-[clamp(2rem,5vw,4rem)]">{p.name}</h3>
        <p className="opacity-80">{p.description}</p>
        <ul className="flex flex-wrap gap-2 text-xs">{p.stack.map((s) => <li key={s} className="border border-paper/40 px-2 py-1">{s}</li>)}</ul>
        <div className="flex gap-4 font-bold underline underline-offset-4">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}{p.source && <a href={p.source} target="_blank" rel="noreferrer">Source</a>}
        </div>
      </div>
    </article>
  );
}
