"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import ArrowBox from "@/components/ArrowBox";
import Roll from "@/components/Roll";
import { site } from "@/data/portfolio";

const field = "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export default function ContactForm() {
  const [s, setS] = useState({ name: "", phone: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  const on = (k: keyof typeof s) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setS({ ...s, [k]: e.target.value });

  // Opens the visitor's email app. For direct inbox delivery without an email app, connect Formspree or Web3Forms.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${s.message}\n\n— ${s.name} (${s.email}${s.phone ? ", " + s.phone : ""})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio inquiry from " + s.name)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors on restricted contexts
    }
  };

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <input required placeholder="Your name" value={s.name} onChange={on("name")} className={field} aria-label="Your name" />
        <input type="tel" placeholder="Phone (optional)" value={s.phone} onChange={on("phone")} className={field} aria-label="Phone" />
        <input required type="email" placeholder="Your email" value={s.email} onChange={on("email")} className={field} aria-label="Your email" />
      </div>
      <textarea required maxLength={600} rows={5} placeholder="Tell me about your project..." value={s.message} onChange={on("message")} className={field} aria-label="Message" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-primary group"><Roll>Send message</Roll><ArrowBox /></button>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
          >
            {copied ? <Check size={15} className="text-accentink" /> : <Copy size={15} />}
            {copied ? "Email copied" : "Copy email"}
          </button>
        </div>
        <span className="text-xs text-muted">{s.message.length}/600</span>
      </div>
      <p className="text-xs text-muted">
        {opened
          ? `Your email app should open shortly — if not, copy ${site.email} and send directly.`
          : "Opens your default email app with this message pre-filled."}
      </p>
    </form>
  );
}
