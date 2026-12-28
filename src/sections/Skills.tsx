import { Layers, Puzzle, ShoppingCart, Smartphone, Code, Server } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { capabilities, skillGroups } from "@/data/portfolio";

const icons = {
  layers: Layers,
  puzzle: Puzzle,
  cart: ShoppingCart,
  phone: Smartphone,
  code: Code,
  server: Server,
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeading
          num="04"
          label="Skills"
          eyebrow="Capabilities"
          title="What I actually build"
          text="Online stores first, plus custom React, Next.js, and Node work when a project needs more."
        />
      </Reveal>

      <div className="grid gap-x-12 md:grid-cols-2">
        {capabilities.map((c, i) => {
          const I = icons[c.icon as keyof typeof icons];
          return (
            <Reveal key={c.title} delay={i * 60}>
              <div className="group flex h-full gap-5 border-t border-line py-7 transition-colors hover:border-accent">
                <span className="font-display text-sm tracking-widest text-accentink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold">{c.title}</h3>
                    <I
                      size={18}
                      className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accentink"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.name} delay={i * 70}>
            <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted">
              {g.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className="glass rounded-full px-3.5 py-1.5 text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
