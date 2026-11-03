"use client";
import { useState } from "react";
import ArrowBox from "@/components/ArrowBox";
import Roll from "@/components/Roll";
import { site } from "@/data/portfolio";

const field = "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export default function ContactForm() {
  const [s, setS] = useState({ name: "", phone: "", email: "", message: "" });
  const on = (k: keyof typeof s) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setS({ ...s, [k]: e.target.value });
  // Opens the visitor's email app. To send without an email app, connect a service like Formspree here.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${s.message}\n\n— ${s.name} (${s.email}${s.phone ? ", " + s.phone : ""})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio inquiry from " + s.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <input required placeholder="Your name" value={s.name} onChange={on("name")} className={field} aria-label="Your name" />
        <input type="tel" placeholder="Phone (optional)" value={s.phone} onChange={on("phone")} className={field} aria-label="Phone" />
        <input required type="email" placeholder="Your email" value={s.email} onChange={on("email")} className={field} aria-label="Your email" />
      </div>
      <textarea required maxLength={600} rows={5} placeholder="Tell me about your project..." value={s.message} onChange={on("message")} className={field} aria-label="Message" />
      <div className="flex items-center justify-between gap-4">
        <button type="submit" className="btn btn-primary group"><Roll>Send message</Roll><ArrowBox /></button>
        <span className="text-xs text-muted">{s.message.length}/600</span>
      </div>
    </form>
  );
}
