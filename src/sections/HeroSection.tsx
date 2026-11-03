"use client";
import SceneLayer from "@/components/SceneLayer";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import HeroSceneLoader from "@/scenes/HeroSceneLoader";
import MagneticButton from "@/components/MagneticButton";
import { site } from "@/data/portfolio";
const words = "HEY, I'M A DEVELOPER WHO MAKES THE WEB MOVE.".split(" ");
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power4.out" }, delay: 1.7 })
        .from(".h-vis", { opacity: 0, scale: 0.8, duration: 1 })
        .from(".h-word", { yPercent: 110, duration: 0.9, stagger: 0.06 }, "-=0.6")
        .from(".h-sub", { y: 24, opacity: 0, stagger: 0.1 }, "-=0.5")
        .from(".h-cta", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.4");
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".h-vis", { y: 160, ease: "none", scrollTrigger: st });
      gsap.to("h1", { y: -80, ease: "none", scrollTrigger: st });
    });
  }, { scope: ref });
  return (
    <section id="hero" ref={ref} className="snap relative isolate min-h-screen flex flex-col justify-end p-6 md:p-12 pt-24">
      <SceneLayer variant="particles" color="#0d0d0d" />
      <div className="h-vis absolute right-0 top-10 w-[60vw] max-w-[520px] aspect-square opacity-90"><HeroSceneLoader /></div>
      <h1 className="display relative z-10 text-[clamp(2.6rem,10vw,9rem)]">
        {words.map((w, i) => <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.2em]"><span className="h-word inline-block transition-colors hover:text-accent">{w}</span></span>)}
      </h1>
      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4">
        <p className="h-sub font-bold">{site.name} — {site.title}</p>
        <p className="h-sub max-w-md">{site.intro}</p>
        {site.available && <p className="h-sub text-sm flex items-center gap-2"><span className="size-2 rounded-full bg-green-600 animate-pulse" />Available for work</p>}
      </div>
      <div className="relative z-10 mt-6 flex flex-wrap gap-3">
        <MagneticButton href="#work" className="h-cta btn-sweep bg-ink text-paper px-6 py-3 font-bold">EXPLORE MY WORK</MagneticButton>
        <MagneticButton href="#contact" className="h-cta btn-sweep border-2 border-ink px-6 py-3 font-bold">LET&apos;S TALK</MagneticButton>
      </div>
      <a href="#work" aria-label="Scroll to featured work" className="h-sub absolute bottom-6 right-6 z-10 text-xs font-bold tracking-widest flex flex-col items-center gap-2"><span>SCROLL</span><span className="block w-px h-12 bg-ink animate-pulse" /></a>
    </section>
  );
}
