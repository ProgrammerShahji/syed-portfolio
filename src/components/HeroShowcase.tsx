"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause } from "lucide-react";
import type { Project } from "@/types/portfolio";

const DURATION = 5000;

export default function HeroShowcase({ items }: { items: Project[] }) {
  const count = items.length;
  const [active, setActive] = useState(count > 2 ? 2 : 0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const lastRef = useRef<number | null>(null);

  const paused = hovered || focused || hidden || reduced;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);

    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Reset progress bar on slide change and clear stuck focus if a button unmounted
  useEffect(() => {
    elapsedRef.current = 0;
    lastRef.current = null;
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
    if (
      containerRef.current &&
      !containerRef.current.contains(document.activeElement)
    ) {
      setFocused(false);
    }
  }, [active]);

  // Smooth 60fps progress loop that pauses cleanly in place
  useEffect(() => {
    if (paused || count < 2) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min(now - lastRef.current, 100);
      lastRef.current = now;
      elapsedRef.current += dt;
      const p = Math.min(elapsedRef.current / DURATION, 1);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        setActive((prev) => (prev + 1) % count);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, paused, count]);

  if (count === 0) return null;

  const leadIdx = active % count;
  const blIdx = (active + 1) % count;
  const brIdx = (active + count - 1) % count;

  const lead = items[leadIdx];
  const secondary =
    count >= 3
      ? [
          { idx: blIdx, project: items[blIdx] },
          { idx: brIdx, project: items[brIdx] },
        ]
      : count === 2
        ? [{ idx: blIdx, project: items[blIdx] }]
        : [];

  return (
    <div
      ref={containerRef}
      className="space-y-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
          setFocused(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      aria-roledescription="carousel"
      aria-label="Featured live builds"
    >
      {/* Top: large featured slot */}
      <div className="glass overflow-hidden rounded-2xl p-2 transition hover:border-accent/40">
        <a
          href={lead.live ?? "#work"}
          target={lead.live ? "_blank" : undefined}
          rel={lead.live ? "noreferrer" : undefined}
          className="group relative block aspect-[16/9] overflow-hidden rounded-xl bg-card"
        >
          <div key={lead.name} className="hero-swap size-full">
            <img
              src={lead.image}
              alt={lead.name}
              className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 text-white">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/80">
                  <span>
                    {String(leadIdx + 1).padStart(2, "0")} /{" "}
                    {String(count).padStart(2, "0")}
                  </span>
                  <span>·</span>
                  <span>
                    {lead.kind}
                    {lead.year ? ` · ${lead.year}` : ""}
                  </span>
                  {(hovered || focused) && count > 1 && (
                    <span className="inline-flex items-center gap-1 text-white/90">
                      <Pause size={10} /> paused
                    </span>
                  )}
                </p>
                <p className="mt-1 font-display text-xl uppercase leading-tight">
                  {lead.name}
                </p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-white transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight size={16} />
              </span>
            </div>
          </div>

          {count > 1 && (
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
              <div
                ref={barRef}
                className="h-full origin-left bg-accent will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          )}
        </a>
      </div>

      {/* Bottom: 2 smaller slots rotating clockwise (click to promote) */}
      {secondary.length > 0 && (
        <div
          className={`grid gap-4 ${secondary.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}
        >
          {secondary.map(({ idx, project: p }) => (
            <button
              key={`${idx}-${p.name}`}
              type="button"
              onClick={() => {
                setActive(idx);
                setFocused(false);
              }}
              aria-label={`Show ${p.name} in featured preview`}
              className="glass hero-swap group overflow-hidden rounded-2xl p-2 text-left transition hover:border-accent/40 focus:outline-none focus-visible:border-accent"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-xl bg-card">
                <img
                  src={p.image}
                  alt={p.name}
                  className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-[11px] uppercase tracking-wide text-muted">
                    {p.kind}
                  </p>
                </div>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-muted transition group-hover:text-accentink"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
