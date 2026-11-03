export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  kind: string;     // filter tab: "WordPress" or "MERN"
  year?: string;
  image?: string;       // card thumbnail, e.g. "/projects/my-project.png"
  heroImage?: string;   // big image in the popup (falls back to `image`)
  gallery?: string[];   // extra screenshots shown as thumbnails in the popup
  video?: string;
  overview?: string;    // longer description shown in the popup
  features?: string[];  // key features / highlights list
  role?: string;        // your role in the project   // e.g. "/projects/my-project.png" (file inside /public/projects)
  live?: string;    // live demo link (optional)
  source?: string;  // GitHub link (optional)
  color?: string;
};
export type JourneyItem = { when: string; title: string; org: string; place: string; detail: string };
