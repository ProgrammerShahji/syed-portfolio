import { ArrowUpRight, ChevronsDown, Github, Linkedin, MapPin } from "lucide-react";
import ArrowBox from "@/components/ArrowBox";
import RotatingText from "@/components/RotatingText";
import Reveal from "@/components/Reveal";
import Roll from "@/components/Roll";
import HeroShowcase from "@/components/HeroShowcase";
import { site, roles, projects } from "@/data/portfolio";

const iconFor = (l: string) =>
  l.toLowerCase().includes("github")
    ? Github
    : l.toLowerCase().includes("linkedin")
      ? Linkedin
      : ArrowUpRight;

export default function Hero() {
  const short = site.name.split(" ").slice(0, 2).join(" ");

  return (
    <section id="home" className="relative isolate overflow-hidden px-6 pb-20 pt-32 md:pt-40">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -left-24 top-10 -z-10 size-96 animate-blob rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -right-24 top-40 -z-10 size-96 animate-blob rounded-full bg-accent2/15 blur-3xl [animation-delay:-7s]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-40 hidden rotate-180 select-none font-display text-4xl uppercase tracking-widest text-fg/15 [writing-mode:vertical-rl] xl:block"
      >
        Portfolio
      </span>

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-6 flex flex-wrap items-center gap-3 text-sm uppercase tracking-widest">
            <span className="font-display text-accentink">01.</span>
            <span className="h-px w-10 bg-accent" />
            <span className="text-muted">E-commerce &amp; Web</span>
            {site.available && (
              <span className="text-xs normal-case tracking-normal text-accentink">
                · Open for freelance
              </span>
            )}
          </p>

          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.4rem)] uppercase leading-[1.05]">
            <span className="block overflow-hidden">
              <span className="line-up block">Online stores</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line-up d1 block">&amp; web apps</span>
            </span>
            <span className="block overflow-hidden">
              <span className="line-up d2 block text-accent">built to sell</span>
            </span>
          </h1>

          <p className="mt-8 font-display text-lg uppercase tracking-wide">{short}</p>
          <p className="mt-1 h-9 font-display text-2xl uppercase md:text-3xl">
            <RotatingText words={roles} />
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{site.intro}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <MapPin size={14} /> {site.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary group">
              <Roll>See live builds</Roll>
              <ArrowBox />
            </a>
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noreferrer" className="btn btn-ghost group">
                <Roll>Résumé</Roll>
                <ArrowBox />
              </a>
            )}
            {site.socials.map((s) => {
              const I = iconFor(s.label);
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="glass grid size-12 place-items-center rounded-xl text-muted transition-all hover:-translate-y-1 hover:text-accentink"
                >
                  <I size={18} />
                </a>
              );
            })}
          </div>
          <a
            href="#work"
            className="mt-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            Scroll to projects <ChevronsDown size={18} className="text-accentink" />
          </a>
        </div>

        <Reveal variant="right" delay={200} className="hidden lg:block">
          {site.heroImage ? (
            <div className="glass overflow-hidden rounded-2xl p-2">
              <img
                src={site.heroImage}
                alt={site.name}
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
            </div>
          ) : (
            <HeroShowcase items={projects} />
          )}
        </Reveal>
      </div>
    </section>
  );
}
