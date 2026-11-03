"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useReducedMotion from "@/hooks/useReducedMotion";
const Scene = dynamic(() => import("./HeroScene"), { ssr: false });
export default function HeroSceneLoader() {
  const still = useReducedMotion();
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { try { setOk(!!document.createElement("canvas").getContext("webgl2")); } catch { setOk(false); } }, []);
  if (ok) return <Scene still={still} />;
  return <div className="w-full h-full rounded-full bg-accent/80 scale-75" aria-hidden="true" />;
}
