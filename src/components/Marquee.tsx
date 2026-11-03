export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 font-display text-xl uppercase text-muted/70">
        {row.map((t, i) => <span key={i} className="flex items-center gap-10 whitespace-nowrap">{t}<span className="size-1.5 rounded-full bg-accent" /></span>)}
      </div>
    </div>
  );
}
