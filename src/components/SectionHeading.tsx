export default function SectionHeading({ num, label, eyebrow, title, text }: { num: string; label: string; eyebrow: string; title: string; text?: string }) {
  return (
    <div className="relative">
      <span aria-hidden="true" className="pointer-events-none absolute -right-12 top-0 hidden rotate-180 select-none font-display text-4xl uppercase tracking-widest text-fg/15 [writing-mode:vertical-rl] xl:block">{label}</span>
      <div className="mb-12 max-w-2xl">
        <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-widest">
          <span className="font-display text-accentink">{num}.</span><span className="h-px w-10 bg-accent" /><span className="text-muted">{eyebrow}</span>
        </p>
        <h2 className="font-display text-3xl uppercase leading-[1.05] md:text-5xl">{title}</h2>
        {text && <p className="mt-4 text-muted">{text}</p>}
      </div>
    </div>
  );
}
