"use client";
import { useEffect, useState } from "react";
export default function RotatingText({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % words.length), 2600); return () => clearInterval(id); }, [words.length]);
  return <span key={i} className="gradient-text inline-block animate-rise">{words[i]}</span>;
}
