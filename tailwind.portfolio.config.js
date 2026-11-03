/** Loaded from globals.css via @config, so it works even if an old tailwind.config.ts is still in the project. */
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: v("bg"), fg: v("fg"), muted: v("muted"), card: v("card"), line: v("line"), accent: v("accent"), accent2: v("accent2"), accentink: v("accentink") },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        rise: { from: { opacity: "0", transform: "translateY(60%)" }, to: { opacity: "1", transform: "none" } },
        blob: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(30px,-20px) scale(1.1)" } },
      },
      animation: { marquee: "marquee 35s linear infinite", float: "float 6s ease-in-out infinite", rise: "rise .5s ease-out", blob: "blob 14s ease-in-out infinite" },
    },
  },
  plugins: [],
};
