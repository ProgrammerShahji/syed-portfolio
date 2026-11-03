import { Layers, Puzzle, ShoppingCart, Smartphone, Code, Server } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Spotlight from "@/components/Spotlight";
import { capabilities, skillGroups } from "@/data/portfolio";

const icons = { layers: Layers, puzzle: Puzzle, cart: ShoppingCart, phone: Smartphone, code: Code, server: Server };

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal><SectionHeading num="04" label="Skills" eyebrow="What I do" title="Skills & services" text="From WordPress sites to React and Node applications." /></Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => { const I = icons[c.icon as keyof typeof icons]; return (
          <Reveal key={c.title} delay={i * 70} variant="zoom">
            <Spotlight className="h-full card-sweep rounded-2xl border border-line bg-card p-6 transition-transform hover:-translate-y-1">
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-accent/10 text-accentink"><I size={20} /></span>
              <h3 className="font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
            </Spotlight>
          </Reveal>
        ); })}
      </div>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g, i) => (
          <Reveal key={g.name} delay={i * 80}>
            <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted">{g.name}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((t) => <li key={t} className="glass rounded-full px-3.5 py-1.5 text-sm">{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
