import SceneLayer from "@/components/SceneLayer";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import Heading from "@/components/Heading";
import Divider from "@/components/Divider";
import MagneticButton from "@/components/MagneticButton";
import { site } from "@/data/portfolio";
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="snap relative isolate min-h-screen flex flex-col justify-between pt-24 bg-paper"
    >
      {/* <SceneLayer variant="blob" color="#ff4d1f" /> */}
      <div className="px-6 md:px-12">
        <Heading className="text-[clamp(2.5rem,9vw,8rem)]">
          Got an idea? Let&apos;s make it move.
        </Heading>
        <Reveal>
          <MagneticButton
            href={`mailto:${site.email}`}
            className="btn-sweep mt-8 bg-ink text-paper px-8 py-4 font-bold"
          >
            {site.email}
          </MagneticButton>
          <ul
            data-reveal
            className="mt-6 flex flex-wrap gap-6 font-bold underline underline-offset-4"
          >
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
            {site.resume && (
              <li>
                <a href={site.resume} target="_blank" rel="noreferrer">
                  Résumé (PDF)
                </a>
              </li>
            )}
          </ul>
          <p data-reveal className="mt-4 text-sm">
            {site.location}
            {site.available && " · ● Open to new opportunities"}
          </p>
        </Reveal>
      </div>
      <div>
        <div className="px-6 md:px-12">
          <Divider className="bg-ink" />
        </div>
        <Marquee
          text="LET'S BUILD SOMETHING GREAT"
          className="display text-[clamp(2rem,6vw,5rem)] py-4 bg-accent"
        />
        <Marquee
          text="WORDPRESS • MERN STACK • REACT • NODE"
          reverse
          className="display text-[clamp(1.5rem,4vw,3rem)] py-3 bg-ink text-paper"
        />
      </div>
    </section>
  );
}
