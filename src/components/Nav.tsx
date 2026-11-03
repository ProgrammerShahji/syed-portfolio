"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ArrowBox from "@/components/ArrowBox";
import ThemeToggle from "@/components/ThemeToggle";
import Roll from "@/components/Roll";
import { site } from "@/data/portfolio";

const links = [["Home", "home"], ["Work", "work"], ["About", "about"], ["Skills", "skills"], ["Process", "process"], ["Contact", "contact"]];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
      setScrolled(h.scrollTop > 20);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "glass" : ""}`}>
      <div className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
        <a href="#home" className="font-display text-lg uppercase tracking-wide">{site.name.split(" ")[0]}<span className="text-accentink">.</span></a>
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map(([l, id], i) => (
            <li key={id}>
              <a href={`#${id}`} className={`flex items-baseline gap-1.5 text-sm transition-colors ${active === id ? "text-fg" : "text-muted hover:text-fg"}`}>
                <span className={`font-display text-[11px] ${active === id ? "text-accentink" : "text-muted/60"}`}>{String(i + 1).padStart(2, "0")}.</span>
                <Roll>{l}</Roll>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary group hidden sm:inline-flex"><Roll>Get in touch</Roll><ArrowBox size="sm" /></a>
          <button className="grid size-9 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="glass mx-4 mb-3 space-y-1 rounded-2xl p-3 lg:hidden">
          {links.map(([l, id], i) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-3 rounded-xl px-4 py-3 text-sm hover:bg-accent/10"><span className="font-display text-xs text-accentink">{String(i + 1).padStart(2, "0")}.</span>{l}</a></li>)}
        </ul>
      )}
    </header>
  );
}
