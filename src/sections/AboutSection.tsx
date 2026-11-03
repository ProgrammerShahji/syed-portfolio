import SceneLayer from "@/components/SceneLayer";
import Reveal from "@/components/Reveal";
import Heading from "@/components/Heading";
import ScrubText from "@/components/ScrubText";
import Journey from "@/components/Journey";
import RotatingBadge from "@/components/RotatingBadge";
import ParallaxText from "@/components/ParallaxText";
import { site } from "@/data/portfolio";
export default function AboutSection() {
  return (
    <section
      id="about"
      className="snap relative isolate bg-accent text-white p-6 md:p-12 py-24 min-h-screen"
    >
      {/* <SceneLayer variant="blob" color="#0d0d0d" /> */}
      <Heading className="text-[clamp(2.5rem,8vw,7rem)] mb-12">
        A little about the human behind the code.
      </Heading>
      <Reveal>
        <div className="grid md:grid-cols-2 gap-8 text-lg items-start">
          <div className="space-y-4">
            {site.about.map((t) => (
              <ScrubText key={t} text={t} />
            ))}
          </div>
          <div data-reveal className="space-y-6">
            <p className="display text-[clamp(1.8rem,4vw,3.5rem)]">
              &ldquo;{site.philosophy}&rdquo;
            </p>
            <RotatingBadge
              text="WORDPRESS • MERN STACK • KARACHI • "
              className="size-40 md:size-52"
            />
          </div>
        </div>
      </Reveal>
      <Journey />
      <ParallaxText
        text="CODE • MOTION • CRAFT •"
        className="mt-16 -mx-6 md:-mx-12 text-[clamp(4rem,14vw,12rem)] text-ink/90"
      />
    </section>
  );
}
