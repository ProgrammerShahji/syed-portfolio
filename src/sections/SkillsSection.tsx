import SceneLayer from "@/components/SceneLayer";
import Heading from "@/components/Heading";
import Reveal from "@/components/Reveal";
import Divider from "@/components/Divider";
import Marquee from "@/components/Marquee";
import { capabilities, tech } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="snap relative isolate p-6 md:p-12 py-24"
    >
      <SceneLayer variant="cubes" color="#0d0d0d" />

      <Divider className="bg-ink" />

      <Reveal>
        <Heading className="text-[clamp(2.5rem,8vw,7rem)] mb-12">
          What I bring to the screen.
        </Heading>

        <ul className="divide-y-2 divide-ink border-y-2 border-ink">
          {capabilities.map((c) => (
            <li
              data-reveal
              key={c.title}
              className="row-sweep py-5 px-2 transition-all duration-500 hover:pl-8"
            >
              <div className="display text-[clamp(1.6rem,5vw,4rem)]">
                {c.title}
              </div>

              <p className="mt-2 max-w-2xl text-base opacity-70">
                {c.text}
              </p>
            </li>
          ))}
        </ul>

        <ul data-reveal className="mt-10 flex flex-wrap gap-3">
          {tech.map((t) => (
            <li
              key={t}
              className="border-2 border-ink px-4 py-2 font-bold"
            >
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      <Marquee
        text={tech.join(" • ")}
        className="display text-[clamp(2rem,6vw,5rem)] mt-16 -mx-6 md:-mx-12 text-accent"
      />

      <Marquee
        text={tech.slice().reverse().join(" • ")}
        reverse
        className="display text-[clamp(2rem,6vw,5rem)] -mx-6 md:-mx-12 text-ink/80"
      />
    </section>
  );
}