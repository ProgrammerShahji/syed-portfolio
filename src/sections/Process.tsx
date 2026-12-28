import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const steps = [
  {
    n: "01",
    time: "Day 1",
    title: "Scope",
    text: "Pages, products, payment flow (COD, WhatsApp, PayPal), and a realistic launch date locked in before work starts.",
    meta: "Output: Brief & quote",
  },
  {
    n: "02",
    time: "Day 2–3",
    title: "Design → Layout",
    text: "Have a Figma, PSD, Adobe XD, or Canva design? I convert it closely. Starting from scratch? I map the mobile-first layout first.",
    meta: "Figma · PSD · XD · Canva",
  },
  {
    n: "03",
    time: "Week 1–2",
    title: "Build",
    text: "WooCommerce, Shopify Liquid, or React/Next.js code structured cleanly so you can update products and pages yourself.",
    meta: "WordPress · Shopify · Next.js",
  },
  {
    n: "04",
    time: "Launch",
    title: "Speed & Go Live",
    text: "Page-speed cleanup, real-phone QA, domain or Vercel deployment, plus post-launch fixes if anything pops up.",
    meta: "Speed · QA · Deploy",
  },
];

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeading
          num="05"
          label="Process"
          eyebrow="Workflow"
          title="From brief to launch"
        />
      </Reveal>
      <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 80}>
            <li className="group relative flex h-full flex-col border-t border-line pt-6 transition-colors hover:border-accent">
              <span
                aria-hidden="true"
                className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-accent"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm tracking-widest text-accentink">
                  {s.n}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  {s.time}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl uppercase">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              <p className="mt-auto border-t border-line/60 pt-4 text-xs tracking-wide text-muted">
                {s.meta}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
