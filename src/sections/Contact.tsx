import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal><SectionHeading num="06" label="Contact" eyebrow="Get in touch" title="Start a project" text="Tell me what you're building or fixing, and I'll reply with a clear next step." /></Reveal>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="space-y-5">
            <li className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accentink"><Mail size={18} /></span><a href={`mailto:${site.email}`} className="break-all hover:text-accentink">{site.email}</a></li>
            <li className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accentink"><MapPin size={18} /></span>{site.location}</li>
            {site.socials.map((s) => (
              <li key={s.label} className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accentink"><ArrowUpRight size={18} /></span><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-accentink">{s.label}</a></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}><ContactForm /></Reveal>
      </div>
    </section>
  );
}