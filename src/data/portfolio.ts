import type { Project, JourneyItem } from "@/types/portfolio";
export const site = {
  name: "Syed Sarfaraz Hussain", title: "WordPress Developer | Junior MERN Stack Developer", location: "Karachi, Pakistan",
  intro: "I build responsive, reliable websites with WordPress and the MERN stack — clean code, dependable results.",
  available: true, email: "syedsarfaraz046@gmail.com",
  socials: [
    // Apne links yahan daalein:
    // { label: "GitHub", href: "https://github.com/username" },
    // { label: "LinkedIn", href: "https://linkedin.com/in/username" },
  ] as { label: string; href: string }[],
  resume: "/resume.pdf",
  heroImage: "", // optional: e.g. "/hero.png" (your photo or a 3D/abstract image shown behind the code card)
  about: [
    "I'm a WordPress developer from Karachi with hands-on experience building responsive, user-friendly websites using WordPress, Elementor, WooCommerce, HTML, CSS and PHP.",
    "I'm now growing into the MERN stack: React.js interfaces, REST APIs with Node and Express, authentication, and MongoDB-powered apps. I care about maintainable code and dependable web solutions.",
  ],
  philosophy: "Maintainable code. Reliable web solutions.",
};
export const projects: Project[] = [
  {
    name: "Style Center — Fashion Store", category: "WooCommerce Store", kind: "WordPress", year: "2025",
    description: "A WooCommerce online store for women's fashion — 3-piece and 2-piece suits, abayas and shawls — with a sliding hero, sale badges, wishlist, compare and quick view.",
    stack: ["WordPress", "WooCommerce", "WoodMart", "Slider Revolution", "CSS"],
    // Screenshot of the live homepage (hero section). Tip: save your own screenshot to /public/projects/style-center.png and use "/projects/style-center.png" instead.
    image: "/projects/thestylecenter.png",
    heroImage: "/projects/thestylecenter.png",
    // gallery: [
    //   "https://thestylecenter.shop/wp-content/uploads/2025/11/3-Piece-Suits.png",
    //   "https://thestylecenter.shop/wp-content/uploads/2025/11/Abaya.png",
    //   "https://thestylecenter.shop/wp-content/uploads/2025/11/shawls.png",
    // ],
    overview: "Style Center is a WooCommerce fashion store built on WordPress for a clothing shop in Karachi. The homepage opens with a full-width hero slider promoting the 3-piece suit, shawl and winter sale collections, followed by trending products, category tiles and top picks. Shoppers can browse by category from a mega menu, preview products with quick view, save items to a wishlist, compare products, choose variants such as size and colour, and order through the cart, Cash on Delivery or WhatsApp.",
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
    name: "AuHub — Clothing Store", category: "WooCommerce Store", kind: "WordPress", year: "2025",
    description: "A WooCommerce clothing store for women's wear — casual, formal, bridal and western — built with Elementor, with sale pricing, product variants and Cash on Delivery.",
    stack: ["WordPress", "WooCommerce", "Elementor", "CSS"],
    image: "/projects/auhub.png",
    heroImage: "/projects/auhub.png",
    overview: "AuHub is a WordPress and WooCommerce online clothing store built with Elementor. The homepage opens with a full-width Summer Collection slider and a category menu (Collection, Casual, Formal, Bridal, Western, Bottom, Nightwear, Tracksuits) with Sale, New and Trending badges, followed by Newly Released, Featured and Best Seller product sections. Shoppers can quick-view products, choose variants, see discounted prices in PKR, track their orders and pay by Cash on Delivery.",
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
    name: "Adamo Graphics — Custom Apparel & Print Store", category: "E-commerce Store", kind: "Shopify",
    description: "An online store for custom racing apparel, team and business wear, print & signage and promotional products, with a mega menu, quick add, wishlist and compare.",
    stack: ["Shopify", "E-commerce"],
    image: "/projects/adamo%20graphics.png",
    heroImage: "/projects/adamo%20graphics.png",
    overview: "Adamo Graphics is an online store for custom racing apparel, team and business wear, print and signage, and promotional products. The storefront has an announcement bar, a multi-level mega menu (Racing Division, Apparel & Signage, Design & Branding), a full-width hero with Start Custom Order and Shop Racing Apparel buttons, collection tiles, and product carousels for posters, jackets, apparel and print items. Customers can search, save to a wishlist, compare, quick-view and quick-add products, and check out with PayPal or Venmo.",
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
    name: "Positivus — Digital Agency Website", category: "Agency Website", kind: "WordPress",
    description: "A WordPress website for a digital marketing agency with a bold hero, clear calls to action, client logos and pages for services, shop, blog and contact.",
    stack: ["WordPress", "CSS"],
    image: "/projects/positivus.png",
    heroImage: "/projects/positivus.png",
    overview: "A WordPress website for a digital marketing agency in the Positivus style, previewed on a Pantheon development environment. The homepage opens with the headline \"Navigating the digital landscape for success\", a short description of the agency's SEO, PPC, social media and content services, and Book a consultation and Request a quote buttons, followed by a row of client logos. The navigation covers Home, Elements, Shop, Services, Blog, About us and Contact us.",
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
  // { name: "Freelance Services Marketplace", category: "MERN Stack — Capstone", description: "A freelance marketplace built during my Coderatory MERN training, featuring user profiles, gig listings and order management.", stack: ["React.js", "Node.js", "Express.js", "MongoDB"], kind: "MERN", year: "2025", image: "/projects/project-1.svg",
  //   overview: "A full-stack freelance marketplace built as the capstone of my MERN training at Coderatory. Freelancers present their services as gigs, and the platform manages user profiles and orders through a REST API backed by MongoDB.",
  //   features: ["User profiles", "Gig listings", "Order management", "REST API with Express & MongoDB", "Responsive React interface"], role: "Full-stack developer",
  //   // live: "https://...", source: "https://github.com/...", gallery: ["/projects/p1-a.png"],
  // },
  // { name: "WordPress Client Websites", category: "WordPress Development", description: "Responsive client sites at Al Hannan IT Solutions: customized themes, integrated plugins, performance and mobile improvements, plus maintenance.", stack: ["WordPress", "Elementor", "HTML", "CSS"], kind: "WordPress", year: "2024", image: "/projects/project-2.svg",
  //   overview: "Responsive websites delivered for clients during my time at Al Hannan IT Solutions. I customized themes, integrated plugins, improved performance and mobile behaviour, and handled ongoing maintenance.",
  //   features: ["Customized themes", "Plugin integration", "Performance improvements", "Mobile responsiveness", "Ongoing maintenance"], role: "WordPress developer",
  //   // live: "https://...", gallery: ["/projects/p2-a.png"],
  // },
  // { name: "Auth & CRUD Builds", category: "Practice Projects", description: "React interfaces using components, hooks and state, backed by Express APIs with authentication and CRUD functionality.", stack: ["React.js", "Express.js", "MongoDB"], kind: "MERN", year: "2025", image: "/projects/project-3.svg",
  //   overview: "A set of practice builds where I paired React interfaces with Express APIs, covering authentication and full CRUD functionality with MongoDB.",
  //   features: ["Component-based React UI", "Hooks & state management", "Express REST APIs", "Authentication", "CRUD functionality"], role: "Full-stack developer",
  //   // live: "https://...", source: "https://github.com/...",
  // },
];
export const journey: JourneyItem[] = [
  { when: "09/2024 – 11/2024", title: "WordPress Developer", org: "Al Hannan IT Solutions", place: "Karachi", detail: "Built and customized client websites, themes and plugins; improved usability, performance and mobile responsiveness." },
  { when: "05/2025 – 07/2025", title: "MERN Stack Development Training", org: "Coderatory", place: "Karachi", detail: "Practical training in MongoDB, Express, React and Node; built APIs, auth and a marketplace capstone." },
  { when: "10/2022 – 08/2025", title: "Diploma in Software Engineering (DAE)", org: "Aligarh Institute of Technology", place: "Karachi", detail: "Three-year diploma in software engineering." },
  { when: "Certification", title: "Python Essentials 1", org: "Cisco Networking Academy", place: "NetAcad", detail: "Successfully completed Python Essentials 1." },
];
export const roles = ["WordPress Developer", "MERN Stack Developer", "React.js Builder"];
export const capabilities = [
  { icon: "layers", title: "WordPress Development", text: "Custom, fast and easy-to-manage WordPress websites for businesses." },
  { icon: "puzzle", title: "Theme & Plugin Customization", text: "Tailoring themes and integrating plugins to match your exact needs." },
  { icon: "cart", title: "WooCommerce & Elementor", text: "Online stores and visual page building with a polished finish." },
  { icon: "phone", title: "Responsive Web Design", text: "Layouts that look and work great on every screen size." },
  { icon: "code", title: "React.js Interfaces", text: "Component-based UIs using hooks and clean state management." },
  { icon: "server", title: "REST APIs & Authentication", text: "Node and Express backends with auth, CRUD and MongoDB." },
];
export const skillGroups = [
  { name: "CMS & Backend PHP", items: ["WordPress", "Elementor", "WooCommerce", "PHP"] },
  { name: "Frontend", items: ["HTML", "CSS", "Tailwind CSS", "React.js"] },
  { name: "Backend & Database", items: ["Node.js", "Express.js", "MongoDB", "MySQL"] },
  { name: "Other", items: ["Python"] },
];
export const tech = skillGroups.flatMap((g) => g.items);
export const process = [
  { n: "01", title: "Discover", text: "Understand your goals, audience and requirements before writing code." },
  { n: "02", title: "Design", text: "Plan the structure and layout so the experience feels simple and clear." },
  { n: "03", title: "Develop", text: "Build with clean, maintainable code that is responsive and fast." },
  { n: "04", title: "Deliver", text: "Test, polish, launch and keep supporting the site afterwards." },
];
