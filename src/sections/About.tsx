import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { site, journey, projects, tech } from "@/data/portfolio";

const stats = [{ to: projects.length, suffix: "", label: "Projects built" }, { to: tech.length, suffix: "+", label: "Technologies" }, { to: 2, suffix: "", label: "Core stacks" }];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal><SectionHeading num="03" label="About" eyebrow="About me" title="The developer behind the code" /></Reveal>
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal variant="left">
          <div className="space-y-5 text-lg leading-relaxed text-muted">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
          <blockquote className="mt-8 border-l-2 border-accent pl-5 font-display text-xl font-medium">&ldquo;{site.philosophy}&rdquo;</blockquote>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <p className="gradient-text font-display text-3xl font-bold"><Counter to={s.to} suffix={s.suffix} /></p>
                <p className="mt-1 text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <ol className="relative space-y-8 border-l border-line pl-8">
          {journey.map((j, i) => (
            <Reveal key={j.title} delay={i * 100} variant="right">
              <li className="relative">
                <span className="absolute -left-[39px] top-1.5 size-3 rounded-full bg-accent ring-4 ring-bg" />
                <p className="text-xs font-medium text-accentink">{j.when} · {j.place}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{j.title}</h3>
                <p className="text-sm">{j.org}</p>
                <p className="mt-1 text-sm text-muted">{j.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
