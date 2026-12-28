import type { Metadata } from "next";
import { Inter, Russo_One } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Russo_One({ subsets: ["latin"], weight: "400", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://syed-portfolio-seven.vercel.app"),
  title: "Syed Sarfaraz Hussain — WordPress, Shopify & Next.js Developer",
  description:
    "Freelance web developer from Karachi building WooCommerce stores, Shopify storefronts, and React / Next.js web apps.",
  openGraph: {
    title: "Syed Sarfaraz Hussain — WordPress, Shopify & Next.js Developer",
    description:
      "WooCommerce stores, Shopify storefronts, and custom React / Next.js apps built for speed and easy updates.",
    type: "website",
  },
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
