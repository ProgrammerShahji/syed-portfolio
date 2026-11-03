import SceneLayer from "@/components/SceneLayer";
import Heading from "@/components/Heading";
import { projects } from "@/data/portfolio";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ProjectShowcase from "@/components/ProjectShowcase";
export default function WorkSection() {
  return (
    <section
      id="work"
      className="snap relative isolate bg-ink text-paper p-6 md:p-12 py-24"
    >
      <SceneLayer variant="particles" color="#ff4d1f" />
      <Reveal>
        <Heading className="text-[clamp(2.5rem,8vw,7rem)] mb-16">
          Things I&apos;ve put into the world.
        </Heading>
      </Reveal>
      <Marquee
        text="SELECTED WORK"
        className="display text-[clamp(3rem,10vw,9rem)] text-accent mb-16 -mx-6 md:-mx-12"
      />
      <div className="space-y-24">
        {projects.map((p, i) => (
          <ProjectShowcase key={p.name} p={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
