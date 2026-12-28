"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/types/portfolio";

const GAP = 24;

export default function ProjectCarousel({ list, all, onOpen }: { list: Project[]; all: Project[]; onOpen: (i: number) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ start: true, end: false, page: 0, pages: 1 });

  const step = () => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + GAP : track.current?.clientWidth ?? 0;
  };

  const update = useCallback(() => {
    const el = track.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const st = step() || 1;
    const pages = Math.max(1, Math.ceil(max / st - 0.05) + 1);
    setS({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4, page: Math.min(pages - 1, Math.round(el.scrollLeft / st)), pages });
  }, []);

  useEffect(() => {
    const el = track.current; if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update); ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [update, list]);

  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  const goTo = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: "smooth" });

  const arrow = "grid size-11 place-items-center rounded-xl border border-fg/25 bg-card text-fg/90 transition-colors enabled:hover:border-accent enabled:hover:text-accentink disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Projects"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div ref={track} className="no-scrollbar -my-4 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto py-4">
        {list.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 90}
            className="w-[88%] shrink-0 snap-start sm:w-[72%] md:w-[calc((100%-24px)/2)]">
            <ProjectCard p={p} index={all.indexOf(p)} onOpen={() => onOpen(i)} />
          </Reveal>
        ))}
      </div>

      {s.pages > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Carousel position">
            {Array.from({ length: s.pages }).map((_, i) => (
              <button key={i} role="tab" aria-selected={i === s.page} aria-label={`Go to slide ${i + 1}`} onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${i === s.page ? "w-8 bg-accent" : "w-2 bg-fg/25 hover:bg-muted"}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <button className={arrow} onClick={() => go(-1)} disabled={s.start} aria-label="Previous projects"><ChevronLeft size={18} /></button>
            <button className={arrow} onClick={() => go(1)} disabled={s.end} aria-label="Next projects"><ChevronRight size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
