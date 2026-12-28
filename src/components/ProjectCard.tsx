"use client";
import { ArrowUpRight } from "lucide-react";
import Spotlight from "@/components/Spotlight";
import type { Project } from "@/types/portfolio";

export default function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  return (
    <div role="button" tabIndex={0} aria-label={`View details: ${p.name}`} onClick={onOpen}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
      className="h-full cursor-pointer rounded-2xl">
      <Spotlight className="group flex h-full flex-col rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
        <div className="relative overflow-hidden rounded-t-2xl">
          {p.image && <img src={p.image} alt={`${p.name} preview`} loading="lazy" className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />}
          <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs">{p.kind}</span>
          <span className="absolute right-4 top-3 font-display text-4xl font-bold text-accent/50">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className="text-xs text-muted">{p.category}{p.year && ` · ${p.year}`}</p>
          <h3 className="font-display text-xl font-semibold leading-snug">{p.name}</h3>
          <p className="text-sm leading-relaxed text-muted">{p.description}</p>
          <ul className="flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accentink">{s}</li>)}</ul>
          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-accentink">
            View details <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Spotlight>
    </div>
  );
}
