import type { Project, JourneyItem } from "@/types/portfolio";

export const site = {
  name: "Syed Sarfaraz Hussain",
  title: "WordPress, Shopify & React Developer",
  location: "Karachi, Pakistan",
  intro:
    "I build WooCommerce stores, Shopify storefronts, and custom React / Next.js apps for businesses in Pakistan and abroad.",
  available: true,
  email: "syedsarfaraz046@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/ProgrammerShahji" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
  ] as { label: string; href: string }[],
  resume: "/resume.pdf",
  heroImage: "",
  about: [
    "I'm a web developer based in Karachi, mostly working on online stores and business sites with WordPress, WooCommerce, Elementor, Shopify, HTML, CSS, and PHP.",
    "Alongside client store builds, I work with React.js, Next.js, Node.js, Express, and MongoDB for custom frontends and full-stack features.",
  ],
  philosophy:
    "If you can't easily update your own store after launch, I haven't finished the job.",
};

export const projects: Project[] = [
  {
    name: "Style Center",
    category: "WooCommerce Store",
    kind: "WordPress",
    year: "2025",
    description:
      "Women's fashion store selling 3-piece suits, abayas, and shawls with category mega menus, wishlist, quick view, and WhatsApp/COD ordering.",
    stack: ["WordPress", "WooCommerce", "WoodMart", "Slider Revolution", "CSS"],
    image: "/projects/thestylecenter.png",
    heroImage: "/projects/thestylecenter.png",
    overview:
      "Built on WordPress and WooCommerce for a Karachi fashion brand. Shoppers land on seasonal campaign banners, filter quickly through a category mega menu, compare items, pick size/colour variants, and check out via Cash on Delivery or WhatsApp.",
    features: [
      "Hero slider with campaign banners and Shop Now links",
      "Category mega menu: 3-piece, 2-piece, Abaya and Shawl",
      "Product cards with sale badges, quick view, wishlist and compare",
      "Variable products with option selection",
      "Promo-code announcement bar and sale-on-sale banner",
      "Cash on Delivery, 14-day exchange and WhatsApp ordering",
      "Customer reviews, newsletter popup and social links",
      "Responsive layout for mobile and desktop",
    ],
    role: "WordPress developer",
    live: "https://thestylecenter.shop/",
  },
  {
    name: "AuHub",
    category: "WooCommerce Store",
    kind: "WordPress",
    year: "2025",
    description:
      "Women's apparel store built with Elementor featuring seasonal collections, PKR sale pricing, order tracking, and Cash on Delivery.",
    stack: ["WordPress", "WooCommerce", "Elementor", "CSS"],
    image: "/projects/auhub.png",
    heroImage: "/projects/auhub.png",
    overview:
      "A WordPress and WooCommerce clothing store built with Elementor. Organizes casual, formal, bridal, and western wear under tagged categories with live stock states, order tracking, and direct WhatsApp header support.",
    features: [
      "Full-width hero slider for the Summer Collection",
      "Category menu with Sale, New and Trending badges",
      "Newly Released, Featured and Best Seller product sections",
      "Sale pricing in PKR with out-of-stock labels",
      "Quick view and variable product options",
      "Order tracking page and Cash on Delivery",
      "Customer feedback slider and newsletter signup",
      "Call / WhatsApp support in the header, free-shipping offer",
    ],
    role: "WordPress developer",
    live: "https://auhub.pk/",
  },
  {
    name: "Adamo Graphics",
    category: "Custom Apparel Store",
    kind: "Shopify",
    description:
      "Shopify storefront for custom racing apparel, team wear, and signage with multi-level navigation, quick add, and PayPal/Venmo checkout.",
    stack: ["Shopify", "E-commerce"],
    image: "/projects/adamo%20graphics.png",
    heroImage: "/projects/adamo%20graphics.png",
    overview:
      "An online store covering custom racing apparel, business wear, print and signage, and promotional gear. Structured around division-based mega menus, product carousels, quick add/compare controls, and custom-order landing pages.",
    features: [
      "Announcement bar and full-width hero with custom-order call to action",
      "Multi-level mega menu across divisions and services",
      "Collection tiles and product carousels",
      "Search, account, wishlist and cart in the header",
      "Quick view, quick add and compare on product cards",
      "Logo design and website package pages for branding services",
      "Age-confirmation popup",
      "Customer reviews and PayPal / Venmo payments",
    ],
    role: "E-commerce developer",
    live: "https://adamographics.com/",
  },
  {
    name: "Positivus Agency",
    category: "Agency Website",
    kind: "WordPress",
    description:
      "Multi-page WordPress agency site with consultation booking, quote requests, client logo strip, and full services navigation.",
    stack: ["WordPress", "CSS"],
    image: "/projects/positivus.png",
    heroImage: "/projects/positivus.png",
    overview:
      "A WordPress website for a digital marketing agency staged on Pantheon. Covers SEO, PPC, social media, and content services alongside dedicated sections for blog, shop, quotes, and consultation booking.",
    features: [
      "Bold hero with illustration and clear calls to action",
      "Request a quote and Book a consultation buttons",
      "Trusted-by client logo strip",
      "Navigation for Services, Shop, Blog, About and Contact",
      "Responsive layout for mobile and desktop",
    ],
    role: "WordPress developer",
    live: "https://dev-samanpk.pantheonsite.io/",
  },
];

export const journey: JourneyItem[] = [
  {
    when: "09/2024 – 11/2024",
    title: "WordPress Developer",
    org: "Al Hannan IT Solutions",
    place: "Karachi",
    detail:
      "Built and customized client sites, themes, and plugins; fixed mobile layout bugs and site speed bottlenecks.",
  },
  {
    when: "05/2025 – 07/2025",
    title: "MERN Stack Development Training",
    org: "Coderatory",
    place: "Karachi",
    detail:
      "Hands-on training in MongoDB, Express, React, and Node: REST APIs, JWT auth, and a freelance marketplace capstone.",
  },
  {
    when: "10/2022 – 08/2025",
    title: "Diploma in Software Engineering (DAE)",
    org: "Aligarh Institute of Technology",
    place: "Karachi",
    detail: "Three-year software engineering diploma.",
  },
  {
    when: "Certification",
    title: "Python Essentials 1",
    org: "Cisco Networking Academy",
    place: "NetAcad",
    detail: "Completed foundational Python programming coursework.",
  },
];

export const roles = [
  "WordPress & WooCommerce Dev",
  "Shopify Storefront Builder",
  "React & Next.js Developer",
];

export const capabilities = [
  {
    icon: "layers",
    title: "WordPress Sites",
    text: "Custom business websites and edits you can manage yourself without touching code.",
  },
  {
    icon: "cart",
    title: "WooCommerce & Shopify",
    text: "Full online stores with variants, COD, WhatsApp ordering, and clean checkout flows.",
  },
  {
    icon: "puzzle",
    title: "Theme & Plugin Work",
    text: "Custom layouts, Elementor/WoodMart tweaks, and fixing slow or broken plugins.",
  },
  {
    icon: "phone",
    title: "Mobile & Speed Fixes",
    text: "Cleaning up spacing, responsive layouts, and page weight on real phones.",
  },
  {
    icon: "code",
    title: "React & Next.js UI",
    text: "Fast component-based frontends, landing pages, and portfolio builds.",
  },
  {
    icon: "server",
    title: "REST APIs & Auth",
    text: "Node and Express endpoints with JWT authentication, CRUD, and MongoDB.",
  },
];

export const skillGroups = [
  {
    name: "E-commerce & CMS",
    items: ["WordPress", "WooCommerce", "Elementor", "Shopify", "PHP"],
  },
  {
    name: "Frontend",
    items: ["HTML", "CSS", "Tailwind CSS", "React.js", "Next.js"],
  },
  {
    name: "Backend & Database",
    items: ["Node.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    name: "Other",
    items: ["Python"],
  },
];

export const tech = skillGroups.flatMap((g) => g.items);

export const process = [
  {
    n: "01",
    title: "Scope",
    text: "A quick brief covering your pages, products, payment flow, and target launch date.",
  },
  {
    n: "02",
    title: "Layout",
    text: "Structuring the homepage, category flow, and mobile screens before building.",
  },
  {
    n: "03",
    title: "Build",
    text: "WordPress/Shopify setup or React/Next.js code focused on speed and easy updates.",
  },
  {
    n: "04",
    title: "Launch",
    text: "Device testing, deployment, and post-launch fixes so everything runs smoothly.",
  },
];
