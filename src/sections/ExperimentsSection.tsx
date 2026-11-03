import SceneLayer from "@/components/SceneLayer";
import Heading from "@/components/Heading";
import Reveal from "@/components/Reveal";
import Divider from "@/components/Divider";
import { process } from "@/data/portfolio";

export default function ExperimentsSection() {
  return (
    <section
      id="process"
      className="snap relative isolate bg-ink text-paper p-6 md:p-12 py-24"
    >
      <SceneLayer variant="rings" color="#ff4d1f" />

      <Divider className="bg-accent" />

      <Reveal>
        <Heading className="text-[clamp(2.5rem,8vw,7rem)] mb-12">
          Curious by default.
        </Heading>

        <ol className="grid md:grid-cols-4 gap-8">
          {process.map((item) => (
            <li
              data-reveal
              key={item.n}
              className="border-t-2 border-accent pt-4 transition-transform duration-300 hover:-translate-y-3 hover:border-paper"
            >
              <span className="text-accent font-mono">
                {item.n}
              </span>

              <h3 className="display text-4xl my-2">
                {item.title}
              </h3>

              <p className="opacity-80">{item.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}