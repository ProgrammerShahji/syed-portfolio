import { ArrowUpRight, ChevronsDown, Github, Linkedin, MapPin } from "lucide-react";
import ArrowBox from "@/components/ArrowBox";
import Counter from "@/components/Counter";
import RotatingText from "@/components/RotatingText";
import Reveal from "@/components/Reveal";
import Roll from "@/components/Roll";
import TypingCode from "@/components/TypingCode";
import { site, roles, projects, tech } from "@/data/portfolio";

const iconFor = (l: string) => (l.toLowerCase().includes("github") ? Github : l.toLowerCase().includes("linkedin") ? Linkedin : ArrowUpRight);
const chip = "glass absolute animate-float rounded-xl px-4 py-2 font-display text-xs uppercase tracking-wide";

export default function Hero() {
  const short = site.name.split(" ").slice(0, 2).join(" ");
  return (
    <section id="home" className="relative isolate overflow-hidden px-6 pb-20 pt-32 md:pt-40">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="absolute -left-24 top-10 -z-10 size-96 animate-blob rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -right-24 top-40 -z-10 size-96 animate-blob rounded-full bg-accent2/15 blur-3xl [animation-delay:-7s]" />
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-40 hidden rotate-180 select-none font-display text-4xl uppercase tracking-widest text-fg/15 [writing-mode:vertical-rl] xl:block">Portfolio</span>

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: text */}
        <div>
          <p className="mb-6 flex flex-wrap items-center gap-3 text-sm uppercase tracking-widest">
            <span className="font-display text-accentink">01.</span><span className="h-px w-10 bg-accent" /><span className="text-muted">Portfolio</span>
            {site.available && (
              <span className="glass ml-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs normal-case tracking-normal">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-green-500" /></span>Available for work
              </span>
            )}
          </p>

          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.4rem)] uppercase leading-[1.05]">
            <span className="block overflow-hidden"><span className="line-up block">Building</span></span>
            <span className="block overflow-hidden"><span className="line-up d1 block">websites for</span></span>
            <span className="block overflow-hidden"><span className="line-up d2 block text-accent">your business</span></span>
          </h1>

          <p className="mt-8 font-display text-lg uppercase tracking-wide">{short}</p>
          <p className="mt-1 h-9 font-display text-2xl uppercase md:text-3xl"><RotatingText words={roles} /></p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{site.intro}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted"><MapPin size={14} /> {site.location}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary group"><Roll>View my work</Roll><ArrowBox /></a>
            {site.resume && <a href={site.resume} target="_blank" rel="noreferrer" className="btn btn-ghost group"><Roll>Résumé</Roll><ArrowBox /></a>}
            {site.socials.map((s) => { const I = iconFor(s.label); return (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="glass grid size-12 place-items-center rounded-xl text-muted transition-all hover:-translate-y-1 hover:text-accentink"><I size={18} /></a>
            ); })}
          </div>
          <a href="#work" className="mt-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">Scroll down <ChevronsDown size={18} className="animate-bounce text-accentink" /></a>
        </div>

        {/* Right: visual */}
        <Reveal variant="right" delay={300} className="hidden lg:block"><div className="relative h-[540px]">
          {site.heroImage && <img src={site.heroImage} alt="" className="absolute right-0 top-0 h-[400px] w-[78%] rounded-2xl object-cover" />}
          <div className="glass absolute left-0 top-10 w-[94%] rounded-2xl p-6 shadow-2xl shadow-accent/10 hover:border-accent/30 transition" >
            <div className="mb-5 flex gap-2"><span className="size-3 rounded-full bg-red-400" /><span className="size-3 rounded-full bg-yellow-400" /><span className="size-3 rounded-full bg-green-400" /></div>
            <TypingCode name={short} available={site.available} />
          </div>

          <span className={`${chip} -top-1 right-4 hover:bg-accent/30 transition`}>WordPress</span>
          <span className={`${chip} right-0 top-[46%] [animation-delay:-2s hover:bg-accent/30 transition]`}>React.js</span>
          <span className={`${chip} left-[-1.5rem] top-[58%] [animation-delay:-4s hover:bg-accent/30 transition]`}>Node.js</span>

          <div className="glass absolute bottom-0 right-6 flex animate-float gap-8 rounded-2xl px-7 py-5 [animation-delay:-3s]">
            <div><p className="font-display text-3xl text-accentink"><Counter to={projects.length} /></p><p className="text-xs text-muted">Projects</p></div>
            <div><p className="font-display text-3xl text-accentink"><Counter to={tech.length} suffix="+" /></p><p className="text-xs text-muted">Technologies</p></div>
            <div><p className="font-display text-3xl text-accentink">2</p><p className="text-xs text-muted">Core stacks</p></div>
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
