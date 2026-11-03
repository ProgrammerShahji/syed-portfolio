import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { process } from "@/data/portfolio";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal><SectionHeading num="05" label="Process" eyebrow="How I work" title="A simple, clear process" /></Reveal>
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {process.map((s, i) => (
          <Reveal key={s.n} delay={i * 100}>
            <li className="h-full card-sweep rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent">
              <span className="gradient-text font-display text-4xl font-bold">{s.n}</span>
              <h3 className="mt-4 font-display text-xl uppercase">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
