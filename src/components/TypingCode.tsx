"use client";
import { useEffect, useState } from "react";

type Seg = [string, string];

export default function TypingCode({ name, available }: { name: string; available: boolean }) {
  const k = "text-accentink", s = "text-accent2", p = "text-muted";
  const segs: Seg[] = [
    ["const ", k], ["developer = {\n", p],
    ["  name: ", p], [`"${name}"`, s], [",\n", p],
    ["  role: ", p], ['"WordPress + MERN"', s], [",\n", p],
    ["  location: ", p], ['"Karachi, PK"', s], [",\n", p],
    ["  stack: [", p], ['"WordPress"', s], [", ", p], ['"React"', s], [",\n          ", p],
    ['"Node"', s], [", ", p], ['"MongoDB"', s], ["],\n", p],
    ["  available: ", p], [String(available), k], [",\n", p],
    ["};", p],
  ];
  const total = segs.reduce((a, [t]) => a + t.length, 0);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(total); return; }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1; setN(i);
      if (i < total) t = setTimeout(tick, 30 + Math.random() * 55);
      else t = setTimeout(() => { i = 0; setN(0); t = setTimeout(tick, 500); }, 4500); // pause, then type again
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [total]);

  let left = n;
  const typed = segs.map(([text, cls], idx) => {
    if (left <= 0) return null;
    const part = text.slice(0, left); left -= text.length;
    return <span key={idx} className={cls}>{part}</span>;
  });

  return (
    <div className="relative overflow-x-auto font-mono text-[13px] leading-7">
      {/* full text reserves the card height (and is what screen readers read) */}
      <pre className="select-none whitespace-pre opacity-0">{segs.map(([t]) => t).join("")}</pre>
      <pre aria-hidden="true" className="absolute inset-0 whitespace-pre">{typed}<span className="caret" /></pre>
    </div>
  );
}
