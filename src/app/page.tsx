import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import Hero from "@/sections/Hero";
import Work from "@/sections/Work";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Process from "@/sections/Process";
import Contact from "@/sections/Contact";
import { tech } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Reveal variant="zoom"><Marquee items={tech} /></Reveal>
        <Work />
        <About />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
