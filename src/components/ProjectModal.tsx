"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink, Github, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Roll from "@/components/Roll";
import ArrowBox from "@/components/ArrowBox";
import type { Project } from "@/types/portfolio";

type Props = { list: Project[]; index: number; onClose: () => void; onChange: (i: number) => void };

export default function ProjectModal({ list, index, onClose, onChange }: Props) {
  const p = list[index];
  const [img, setImg] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const images = [p.heroImage ?? p.image, ...(p.gallery ?? [])].filter(Boolean) as string[];
  const prev = list[index - 1], next = list[index + 1];

  // lock page scroll + restore focus on close
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => { document.body.style.overflow = ""; opener?.focus?.(); };
  }, []);

  // reset image + scroll when switching project
  useEffect(() => { setImg(0); panel.current?.scrollTo({ top: 0 }); }, [index]);

  // keyboard: Esc closes, arrows navigate, Tab stays inside the dialog
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && next) onChange(index + 1);
      if (e.key === "ArrowLeft" && prev) onChange(index - 1);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, next, prev, onClose, onChange]);

  const btn = "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform";

  return createPortal(
    <div className="anim-fade fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog" aria-modal="true" aria-labelledby="pm-title"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={panel} data-lenis-prevent className="anim-pop relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-line bg-card shadow-2xl sm:rounded-2xl">
        <div className="sticky top-0 z-10 h-0">
          <button ref={closeBtn} onClick={onClose} aria-label="Close" className="glass absolute right-4 top-4 grid size-10 place-items-center rounded-full transition-colors hover:text-accentink"><X size={18} /></button>
        </div>

        {/* Hero image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-line">
          {images[img] && <img src={images[img]} alt={`${p.name} screenshot ${img + 1}`} className="size-full object-cover  " />}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-card to-transparent" />
        </div>
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto px-6 pt-4 md:px-10">
            {images.map((src, i) => (
              <button key={src + i} onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`}
                className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity ${i === img ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="grid gap-10 p-6 md:grid-cols-[1.6fr_1fr] md:p-10">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accentink">{p.kind}</span>
              <span className="text-xs text-muted">{p.category}{p.year && ` · ${p.year}`}</span>
            </div>
            <h3 id="pm-title" className="font-display text-3xl font-bold tracking-tight md:text-4xl">{p.name}</h3>
            <p className="mt-5 leading-relaxed text-muted">{p.overview ?? p.description}</p>
            {p.features && p.features.length > 0 && (
              <>
                <h4 className="mb-4 mt-8 font-display text-lg font-semibold">Key features</h4>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accentink"><Check size={12} strokeWidth={3} /></span>{f}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="space-y-6">
            <div className="space-y-3">
              {p.live
                ? <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary group w-full"><Roll>Live preview</Roll><ArrowBox /></a>
                : <button disabled title="Add a `live` link in src/data/portfolio.ts" className={`${btn} cursor-not-allowed border border-line text-muted`}><ExternalLink size={16} /> Live preview unavailable</button>}
              {p.source && <a href={p.source} target="_blank" rel="noreferrer" className="btn btn-ghost group w-full"><Roll>Source code</Roll><ArrowBox /></a>}
            </div>
            <dl className="glass space-y-3 rounded-2xl p-5 text-sm">
              {p.role && <div className="flex justify-between gap-4"><dt className="text-muted">Role</dt><dd className="text-right font-medium">{p.role}</dd></div>}
              {p.year && <div className="flex justify-between gap-4"><dt className="text-muted">Year</dt><dd className="font-medium">{p.year}</dd></div>}
              <div className="flex justify-between gap-4"><dt className="text-muted">Type</dt><dd className="text-right font-medium">{p.category}</dd></div>
            </dl>
            <div>
              <h4 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted">Tech stack</h4>
              <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full bg-accent/10 px-3 py-1.5 text-xs text-accentink">{s}</li>)}</ul>
            </div>
          </aside>
        </div>

        {/* Prev / next */}
        {list.length > 1 && (
          <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4 text-sm md:px-10">
            <button disabled={!prev} onClick={() => onChange(index - 1)} className="inline-flex max-w-[45%] items-center gap-2 text-muted transition-colors enabled:hover:text-fg disabled:opacity-30"><ChevronLeft size={16} /><span className="truncate">{prev ? prev.name : "Previous"}</span></button>
            <button disabled={!next} onClick={() => onChange(index + 1)} className="inline-flex max-w-[45%] items-center gap-2 text-muted transition-colors enabled:hover:text-fg disabled:opacity-30"><span className="truncate">{next ? next.name : "Next"}</span><ChevronRight size={16} /></button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
