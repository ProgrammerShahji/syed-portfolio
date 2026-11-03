import type { Metadata } from "next";
import { Inter, Russo_One } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Russo_One({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  title: "Syed Sarfaraz Hussain — WordPress & MERN Developer",
  description: "WordPress developer and junior MERN stack developer from Karachi, Pakistan.",
  openGraph: { title: "Syed Sarfaraz Hussain — WordPress & MERN Developer", description: "Responsive, reliable websites with WordPress and the MERN stack.", type: "website" },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><SmoothScroll />{children}</body>
    </html>
  );
}
