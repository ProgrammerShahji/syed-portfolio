"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import { projects } from "@/data/portfolio";

const tabs = ["All", ...Array.from(new Set(projects.map((p) => p.kind)))];

export default function Work() {
  const [tab, setTab] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = projects.filter((p) => tab === "All" || p.kind === tab);
  const gridCols = list.length === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeading
          num="02"
          label="Projects"
          eyebrow="Live builds"
          title="Recent client work"
          text="Online stores and business sites built for speed, mobile checkout, and easy updates."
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

      <div key={tab} className={`grid gap-6 ${gridCols}`}>
        {list.map((p, i) => (
          <Reveal key={p.name} delay={i * 80} className="h-full">
            <ProjectCard p={p} index={projects.indexOf(p)} onOpen={() => setOpen(i)} />
          </Reveal>
        ))}
      </div>

      {open !== null && list[open] && (
        <ProjectModal list={list} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </section>
  );
}