import { Mail, MapPin, ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeading
          num="06"
          label="Contact"
          eyebrow="Get in touch"
          title="Start a project"
          text="Tell me what you're building or fixing, and I'll reply with a clear next step."
        />
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-between gap-10">
            <ul className="space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accentink">
                  <Mail size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-widest text-muted">Email</p>
                  <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-accentink">
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accentink">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-muted">Location</p>
                  <p>{site.location} · PKT (UTC+5)</p>
                </div>
              </li>
              {site.socials.map((s) => (
                <li key={s.label} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accentink">
                    <ArrowUpRight size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-muted">Profile</p>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 transition-colors hover:text-accentink"
                    >
                      {s.label}
                      <ArrowUpRight
                        size={14}
                        className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accentink"
                      />
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-line pt-6">
              <p className="flex items-center gap-2.5 text-sm font-medium">
                <Clock size={16} className="shrink-0 text-accentink" />
                Typically replies within 24 hours
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Open for WooCommerce stores, Shopify customizations, and React / Next.js builds.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
