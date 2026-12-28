"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ProjectCarousel from "@/components/ProjectCarousel";
import ProjectModal from "@/components/ProjectModal";
import { projects } from "@/data/portfolio";

const tabs = ["All", ...Array.from(new Set(projects.map((p) => p.kind)))];
const leadOrder = ["Style Center", "Adamo Graphics"];
const ordered = [...projects].sort((a, b) => {
  const ai = leadOrder.indexOf(a.name);
  const bi = leadOrder.indexOf(b.name);
  if (ai === -1 && bi === -1) return 0;
  if (ai === -1) return 1;
  if (bi === -1) return -1;
  return ai - bi;
});

export default function Work() {
  const [tab, setTab] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = ordered.filter((p) => tab === "All" || p.kind === tab);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeading
          num="02"
          label="Projects"
          eyebrow="Live builds"
          title="Recent client work"
          text="Selected live builds from 59+ client sites — built for speed, mobile checkout, and easy updates."
        />
      </Reveal>
      <Reveal delay={100}>
        <div className="mb-10 flex flex-wrap gap-2" role="tablist">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => {
                setTab(t);
                setOpen(null);
              }}
              className={`rounded-xl px-5 py-2 text-sm transition-colors ${
                tab === t ? "btn-primary" : "border border-line text-muted hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </Reveal>

      <ProjectCarousel key={tab} list={list} all={ordered} onOpen={setOpen} />

      {open !== null && list[open] && (
        <ProjectModal list={list} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </section>
  );
}
