import portrait from "../assets/portrait.jpg";
import projectMeal from "../assets/project-meal.jpg";
import projectShop from "../assets/project-shop.jpg";
import projectLanding from "../assets/project-landing.jpg";

/* ------------------------------------------------------------------ */
/*  Single source of truth — the filled-in placeholders of the brief.  */
/*  Swap any value here to reuse the template for another person.      */
/* ------------------------------------------------------------------ */

export const BRAND_NAME = "SABBIR";

export const CONTACT_EMAIL = "its.sabbir.online@gmail.com";

export const LOCATION = "Dhaka, Bangladesh";

export const HERO = {
  greeting: "Hello.",
  headline: "I'm Md Sabbir Ahmed",
  tagline: "Front-End Web Developer",
  subtext:
    "NSDA Level-3 certified developer crafting fast, responsive, pixel-true websites — from e-commerce stores to landing pages that convert.",
  primaryCta: { text: "Hire Me", href: "#contacts" },
  secondaryCta: { text: "View Projects", href: "#projects" },
  portrait,
};

export const TICKER_SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript ES6+",
  "Responsive Design",
  "Git & GitHub",
  "UI/UX Layouts",
  "Prompt Engineering",
  "AI Workflow Integration",
  "Problem Solving",
  "Client Communication",
];

export const ABOUT = {
  text: "Dedicated and disciplined NSDA Level-3 Certified Web Developer and Honours 1st-year student with a strong academic record (GPA 5.00 Dakhil, GPA 4.75 Alim) and Hifz-ul-Quran completion. Skilled in modern front-end technologies — HTML5, CSS3 and JavaScript — with a focus on responsive design. I pair government-certified technical expertise with analytical problem-solving, high retention and close attention to detail, delivering clean work for international clients on Upwork and Fiverr.",
  stats: [
    { value: "5.00", label: "GPA — Dakhil" },
    { value: "4.75", label: "GPA — Alim" },
    { value: "3", label: "Freelance Platforms" },
  ],
};

export type Service = {
  title: string;
  blurb: string;
  icon: "store" | "wrench" | "megaphone";
};

/* The four listed services, normalized into exactly three items. */
export const SERVICES: Service[] = [
  {
    icon: "store",
    title: "E-Commerce & Landing Pages",
    blurb:
      "Conversion-focused online stores and landing pages, hand-coded and fully responsive on every screen.",
  },
  {
    icon: "wrench",
    title: "Website Management & Bug Fixes",
    blurb:
      "Ongoing maintenance, performance tuning and fast, reliable front-end bug fixes for live sites.",
  },
  {
    icon: "megaphone",
    title: "Meta Marketing",
    blurb:
      "Targeted Facebook & Instagram ad campaigns that push real, measurable traffic to your website.",
  },
];

export type Project = {
  index: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  github: string;
  live: string;
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Smart Meal Manager",
    description:
      "A comprehensive meal-tracking web application that calculates daily nutrition statistics. Features custom calculation logic, a responsive UI, local data persistence and automated PDF report generation — built end-to-end with vanilla web technologies.",
    tags: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "PDF Reports"],
    image: projectMeal,
    alt: "Smart Meal Manager dashboard with calorie stats and a weekly chart",
    github: "https://github.com/sabbirprojects",
    live: "https://github.com/sabbirprojects",
  },
  {
    index: "02",
    title: "Stride — Sneaker Store",
    description:
      "A responsive e-commerce storefront for a sneaker brand: product grid with hover states, a clean checkout flow and mobile-first layouts. Delivered as a freelance build for an international client, optimized for speed and conversions.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive", "E-Commerce"],
    image: projectShop,
    alt: "Dark e-commerce homepage with a sneaker hero and product grid",
    github: "https://github.com/sabbirprojects",
    live: "https://github.com/sabbirprojects",
  },
  {
    index: "03",
    title: "Launchpad — SaaS Landing Page",
    description:
      "A high-converting landing page pairing bold typography with a focused single CTA. Built SEO-ready and paired with a Meta ads campaign that drove qualified sign-ups in the first week after launch.",
    tags: ["HTML5", "CSS3", "JavaScript", "SEO", "Meta Ads"],
    image: projectLanding,
    alt: "Dark SaaS landing page with headline, product preview and feature cards",
    github: "https://github.com/sabbirprojects",
    live: "https://github.com/sabbirprojects",
  },
];

export const SOCIALS = {
  github: "https://github.com/sabbirprojects",
  linkedin: "https://www.linkedin.com/in/md-sabbir-ahmmed-054631406/",
  upwork: "https://www.upwork.com/freelancers/~0149077c60076a9a91?mp_source=share",
  fiverr: "https://www.fiverr.com/sabbir_projects/",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contacts", href: "#contacts" },
];
// ── Certification block ──────────────────────────────────
export const certification = {
  label: 'Certification',
  headingLead: 'NSDA Web Design & Development',
  headingAccent: 'Level 3',
  body:
    'Successfully completed the nationally recognised NSDA Web Design & Development Level 3 programme — demonstrating hands-on proficiency in responsive web development, modern UI implementation, and front-end best practices validated by a certified industry assessor.',
  details: [
    { label: 'Qualification', value: 'Level 3 Certificate' },
    { label: 'Issuing Body', value: 'NSDA Bangladesh' },
    { label: 'Status', value: 'Successfully Completed' },
    { label: 'Recognition', value: 'Nationally Recognised' },
  ],
  metadata: [
    { label: 'Issue Year', value: '2024' },
    { label: 'Credential ID', value: 'NSDA-WD3-2024' },
  ],
  verifyUrl: '#', // ← replace with your real verification link if available
  skills: [
    'HTML5',
    'CSS3',
    'Responsive Design',
    'Bootstrap',
    'JavaScript',
    'UI Design',
    'Frontend Development',
    'Web Accessibility',
    'Problem Solving',
    'Version Control',
  ],
} as const