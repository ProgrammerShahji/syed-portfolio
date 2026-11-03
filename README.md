# Portfolio — Next.js + Tailwind (no heavy libraries)

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Customize (Roman Urdu)
- Sara content: `src/data/portfolio.ts` (naam, roles, email, socials, projects, experience, skills, process).
- Project image: file `public/projects/` mein rakho, phir `image: "/projects/naam.png"` likho.
- Project links: `live: "https://..."`, `source: "https://github.com/..."` (khali ho to button hide).
- Project tab: har project mein `kind: "WordPress"` ya `"MERN"` (filter tabs khud ban jate hain).
- Socials: `socials` array mein GitHub / LinkedIn add karo (hero + contact mein khud aa jate hain).
- Colors: `src/app/globals.css` mein `--accent`, `--accent2`, `--accentink`. Tailwind config: `tailwind.portfolio.config.js` (globals.css ki pehli line `@config` isi ko load karti hai).
- Contact form `mailto:` use karta hai. Direct email bhejna ho to Formspree/EmailJS `ContactForm.tsx` mein laga lo.

## Project popup
Card par click karne se popup khulta hai (Esc se band, ← → se agla/pichla project).
Har project mein `src/data/portfolio.ts` me ye optional fields hain:
- `heroImage` — popup ki badi image (na do to `image` use hoti hai)
- `gallery: ["/projects/a.png", ...]` — extra screenshots (thumbnails ban jate hain)
- `overview`, `features: [...]`, `role` — popup ki details
- `live` — "Live preview" button (na ho to button disabled dikhta hai)
- `source` — "Source code" button (na ho to hide)
