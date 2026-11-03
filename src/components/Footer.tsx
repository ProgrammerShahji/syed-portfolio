"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Roll from "@/components/Roll";
import Reveal from "@/components/Reveal";
import { site } from "@/data/portfolio";

const menu = [["Home", "home"], ["Work", "work"], ["About", "about"], ["Skills", "skills"], ["Process", "process"], ["Contact", "contact"]];

export default function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" });
    const t = () => setTime(f.format(new Date())); t();
    const id = setInterval(t, 30000); return () => clearInterval(id);
  }, []);
  const h = "mb-4 font-display text-sm uppercase tracking-widest text-accentink";
  return (
    <footer className="border-t border-line bg-card/50">
      <Reveal><div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl uppercase">{site.name.split(" ")[0]}<span className="text-accentink">.</span></p>
          <p className="mt-3 max-w-xs text-sm text-muted">{site.philosophy}</p>
        </div>
        <div>
          <h4 className={h}>Menu</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {menu.map(([l, id], i) => <li key={id}><a href={`#${id}`} className="group flex items-baseline gap-2 text-muted transition-colors hover:text-fg"><span className="font-display text-[11px] text-accentink">{String(i + 1).padStart(2, "0")}.</span><Roll>{l}</Roll></a></li>)}
          </ul>
        </div>
        <div>
          <h4 className={h}>Contact</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-accentink">{site.email}</a></li>
            <li>{site.location}</li>
            <li>Local time: {time || "--:--"} PKT</li>
            {site.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-accentink">{s.label}</a></li>)}
          </ul>
        </div>
      </div></Reveal>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="#home" className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-accent hover:text-fg">
            <Roll>Back to top</Roll><ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
