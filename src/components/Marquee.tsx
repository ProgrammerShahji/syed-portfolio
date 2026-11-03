type MarqueeProps = {
  items?: string[];
  text?: string;
  reverse?: boolean;
  className?: string;
};

export default function Marquee({
  items,
  text,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const content = items ?? (text ? [text] : []);
  const row = [...content, ...content];

  return (
    <div
      className={`overflow-hidden border-y border-line py-5 ${className}`}
      aria-hidden="true"
    >
      <div
        className={`flex w-max animate-marquee gap-10 font-display text-xl uppercase text-muted/70 ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap"
          >
            {item}
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}