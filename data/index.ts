/**
 * Portfolio content.
 *
 * Every fact here comes from Daniyal's CV, the project handoff document, his LinkedIn
 * profile or the projects' own READMEs. Keep it that way: no invented roles, dates or
 * metrics. Where something isn't documented (for example dates at Market Thrive), the
 * field is simply left out and the UI handles its absence.
 */

export const profile = {
  name: "Daniyal Safdar",
  firstName: "Daniyal",
  title: "AI-native software engineer",
  location: "Lahore, Pakistan",
  timeZone: "Asia/Karachi",
  timeZoneLabel: "PKT, UTC+5",
  email: "idaniyaal07@gmail.com",
  availability: "Open to remote roles",
  /** The hero diff: the role he moved away from, and the one he works in now. */
  diff: {
    removed: "Frontend developer.",
    added: "AI-native engineer who ships.",
  },
  lead:
    "I build production web apps with React, Next.js and TypeScript, and I use AI every day to plan, write, debug and review them. Right now I’m a frontend developer at Market Thrive, and I’m learning backend by building a Django platform from scratch.",
  bio: [
    "I’m a software engineer in Lahore with about a year of experience building and shipping real web products in React, Next.js and TypeScript.",
    "AI is part of how I work every day, across design, coding, debugging and architecture, and I’ve built agent-based tools on top of LLM APIs. I ship quickly, learn new stacks by building with them, and change my approach fast when it proves wrong.",
  ],
  education: {
    degree: "BS Computer Engineering",
    school: "Khawaja Fareed University of Engineering and Information Technology (KFUEIT)",
    schoolShort: "KFUEIT",
    period: "2020 – 2024",
  },
  links: {
    github: "https://github.com/idaniyaal07",
    linkedin: "https://www.linkedin.com/in/daniyal-safdar-813b97423/",
  },
} as const;

export const navItems = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
] as const;

/* ------------------------------------------------------------------ projects */

export type ProjectFilter = "Live" | "AI" | "Next.js" | "Backend";

export interface ProjectMedia {
  /** 2:1 desktop capture in /public/work. */
  desktop: string;
  /** Optional 390×800 phone capture in /public/work. */
  phone?: string;
  /** What the browser frame's address bar shows. */
  address: string;
  alt: string;
}

export interface ProjectSection {
  heading: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  /** What kind of work this is, in plain words. */
  kind: string;
  /** Daniyal's role, only where it is documented. */
  role?: string;
  filters: ProjectFilter[];
  stack: string[];
  media?: ProjectMedia;
  links: { live?: string; liveLabel?: string; source?: string };
  sections: ProjectSection[];
  /** Context a reader should know, e.g. that screenshots use demo data. */
  note?: string;
  /** A hint of the product's own brand colour, used to tint its showcase backdrop. */
  tone?: string;
}

export const projects: Project[] = [
  {
    slug: "crawlty",
    tone: "#e5212e",
    title: "Crawlty",
    tagline: "AI lead generation for freelancers and agencies",
    summary:
      "Crawlty watches Reddit and Facebook Groups for people asking to hire a freelancer or agency, scores each post for buying intent and sends the strongest ones to its users. I worked across the frontend: onboarding, the analytics dashboard and the landing page.",
    kind: "Live product",
    role: "Frontend developer",
    filters: ["Live", "AI", "Next.js"],
    stack: ["React", "Next.js", "CSS design system"],
    media: {
      desktop: "/work/crawlty-desktop.jpg",
      phone: "/work/crawlty-phone.jpg",
      address: "crawlty.com",
      alt: "Crawlty landing page: “Stop pitching strangers. Reply to buyers who already want to hire you.”",
    },
    links: { live: "https://crawlty.com" },
    sections: [
      {
        heading: "What I built",
        items: [
          "A multi-step onboarding questionnaire on useReducer and a feature-folder structure, with a config-driven details step, anonymous lead capture and no form library.",
          "A proof-first landing page redesign (the problem, a comparison table, then the outcome) with hero entrance animations and floating platform icons: live platforms in full colour, roadmap ones dimmed.",
          "A dashboard refactor that replaced hardcoded KPI trends with computed ones (getPeriodBounds, computeTrend), a period selector that filters every KPI through useMemo, and a working Priority Leads panel.",
          "An accessible custom dropdown (listbox role, keyboard navigation, click-outside handling) in place of the native select.",
          "An account settings redesign with grouped section cards and a sticky save and discard bar, plus layout fixes such as pinning the sidebar footer with 100dvh.",
        ],
      },
    ],
  },
  {
    slug: "market-thrive",
    tone: "#4c5fd5",
    title: "Market Thrive",
    tagline: "Website for a software and growth agency",
    summary:
      "The marketing site for Market Thrive, an agency that builds apps for founders and grows online stores. As a frontend developer on the team, I build and maintain features across the site.",
    kind: "Live website",
    role: "Frontend developer",
    filters: ["Live", "Next.js"],
    stack: ["Next.js", "TypeScript", "CSS design system"],
    media: {
      desktop: "/work/markethrive-desktop.jpg",
      phone: "/work/markethrive-phone.jpg",
      address: "markethrive.co",
      alt: "Market Thrive homepage: “We build it. Then we grow it.”",
    },
    links: { live: "https://markethrive.co" },
    sections: [
      {
        heading: "What I built",
        items: [
          "A case study page with a bento-grid highlights panel, backed by new TypeScript types and a parser function.",
          "The blog listing: a custom category filter dropdown, a shared BlogCard component and author avatars with a favicon fallback.",
          "An “Our Work” carousel in plain JavaScript: translateX transitions with custom cubic-bezier easing, category tabs, dot pagination and disabled states, with no carousel library.",
          "A rebuilt footer with a call-to-action column, and sharper team portraits after fixing the next/image fill, sizes and quality settings.",
        ],
      },
      {
        heading: "How the content works",
        items: [
          "Blog posts and case studies are data-driven: the pages parse HTML strings rather than pulling from a CMS.",
        ],
      },
    ],
  },
  {
    slug: "opportunity-engine",
    tone: "#0f766e",
    title: "Opportunity Engine",
    tagline: "Prospecting platform for Shopify agencies",
    summary:
      "A subscription app that helps Shopify agencies find stores worth pitching. It checks public storefronts in a reproducible way, confirms findings over time and turns them into evidence-backed outreach briefs. It’s my first backend project, built to learn backend fundamentals hands-on.",
    kind: "Learning project",
    filters: ["Backend", "Next.js"],
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "Playwright", "Docker", "Next.js"],
    media: {
      desktop: "/work/opportunity-engine-desktop.jpg",
      address: "localhost/opportunities",
      alt: "Opportunity Engine opportunities inbox for a demo workspace, listing three stores with scored findings.",
    },
    links: {},
    note: "Screenshots show a demo workspace with fictional stores.",
    sections: [
      {
        heading: "What it does",
        items: [
          "Discovers Shopify stores continuously, or works from an agency’s own list of prospect domains.",
          "Filters prospects against each workspace’s ideal customer profile before scanning them.",
          "Runs reproducible checks on public storefronts and confirms findings after a delay, so one-off glitches don’t turn into pitches.",
          "Turns confirmed findings into evidence-backed outreach briefs.",
        ],
      },
      {
        heading: "How it’s built",
        items: [
          "A Django 5 and Django REST Framework API on PostgreSQL.",
          "Celery workers with Redis for scheduled and background jobs, plus a Playwright browser worker for storefront checks.",
          "A Next.js frontend, with the whole stack running in Docker Compose.",
        ],
      },
    ],
  },
  {
    slug: "supersaver",
    tone: "#e4572e",
    title: "SuperSaver",
    tagline: "Online storefront for a cash and carry chain",
    summary:
      "A customer storefront for a Rawalpindi cash and carry business with two branches. I own the storefront UX and UI, while the backend team owns POS routing, payments and inventory. It’s in the design phase, with an information-architecture prototype online.",
    kind: "Storefront prototype",
    role: "Storefront UX and UI",
    filters: ["Live", "Next.js"],
    stack: ["Next.js", "Figma"],
    media: {
      desktop: "/work/supersaver-desktop.jpg",
      phone: "/work/supersaver-phone.jpg",
      address: "supersaver1.lovable.app",
      alt: "SuperSaver storefront prototype with a weekly savings banner and grocery categories.",
    },
    links: { live: "https://supersaver1.lovable.app", liveLabel: "Open the prototype" },
    sections: [
      {
        heading: "Planned scope",
        items: [
          "Location detection and branch selection before anything goes in the cart.",
          "Category and product pages, the cart and customer accounts.",
          "Checkout with JazzCash, Easypaisa, bank transfer and cash on delivery.",
          "Delivery tracking, a driver status page and a WhatsApp ordering option.",
        ],
      },
    ],
  },
  {
    slug: "offrent",
    tone: "#1f4e79",
    title: "OffRent Audit",
    tagline: "Rental invoice audits for construction teams",
    summary:
      "A multi-tenant web app for construction accounts-payable teams. They upload equipment rental invoices, verify the extracted data, audit for overcharges and export dispute packages for their suppliers.",
    kind: "Web app",
    filters: ["Next.js", "Backend"],
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Redis", "Docker", "Playwright"],
    media: {
      desktop: "/work/offrent-desktop.jpg",
      address: "OffRent Audit, demo company",
      alt: "OffRent Audit recovery dashboard for the built-in demo company.",
    },
    links: {},
    note: "Shown with the app’s built-in demo company; every record is fictional.",
    sections: [
      {
        heading: "What it does",
        items: [
          "Lets reviewers verify the data extracted from uploaded rental invoices before anything is audited.",
          "Audits for duplicate charges, incorrect rates and rental-end gaps.",
          "Lets teams approve findings and export dispute packages for suppliers.",
          "Tracks potential, disputed and actual recovery as separate figures, so savings are never overstated.",
        ],
      },
    ],
  },
  {
    slug: "saffron-city",
    tone: "#d97706",
    title: "Saffron City",
    tagline: "Management system for a real estate dealership",
    summary:
      "A multi-portal management system for a real estate marketing dealership with four offices in Islamabad, covering inventory, the purchase-to-transfer lifecycle, commissions, HR and payroll, and accounting.",
    kind: "Web app",
    filters: ["Next.js", "Backend"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    links: {},
    sections: [
      {
        heading: "What it covers",
        items: [
          "Internal roles for the owner, office managers, accountants, HR and agents, plus self-service portals for dealers and clients.",
          "Inventory and the full purchase-to-transfer lifecycle.",
          "Agent commissions, HR and payroll, and centralised accounting.",
          "Token management, documents, SMS notifications and reporting.",
        ],
      },
    ],
  },
  {
    slug: "ai-manual-generator",
    tone: "#7c3aed",
    title: "AI Manual Generator",
    tagline: "Workflow recorder and guide editor",
    summary:
      "A SaaS product with a browser extension that records workflows and a web app to edit and publish them as guides. I designed the UX and information architecture, and reviewed the backend architecture.",
    kind: "Design and architecture",
    role: "UX, information architecture and architecture review",
    filters: ["AI"],
    stack: ["Figma", "Mermaid", "Node.js", "TypeScript", "Express", "MongoDB"],
    links: {},
    sections: [
      {
        heading: "What I did",
        items: [
          "A full UX and information-architecture blueprint covering the extension and web app screens.",
          "A Figma design-system plan: seven sequenced prompts for a Figma agent, with colour values, spacing and type scales, and tokens.",
          "Mermaid diagrams for the product flow, data flow, system architecture, entity state machines and a role and permission matrix.",
        ],
      },
      {
        heading: "Backend review",
        items: [
          "Flagged base64 media stored in MongoDB documents (a risk against the 16 MB document limit), a non-portable FFmpeg downloader and a fragile four-key OpenRouter rotation.",
          "Recommended a BullMQ and Redis job queue, a Turborepo and pnpm monorepo (web, API, extension and shared types), TanStack Query on the frontend, and a managed realtime provider if live collaboration is in v1.",
        ],
      },
    ],
  },
];

export const projectFilters: ProjectFilter[] = ["Live", "AI", "Next.js", "Backend"];

export const filterLabels: Record<ProjectFilter, string> = {
  Live: "Live",
  AI: "AI products",
  "Next.js": "Next.js",
  Backend: "Backend",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/* -------------------------------------------------------------------- skills */

export interface Skill {
  name: string;
  /** Project slugs where this skill was used. */
  usedIn?: string[];
  /** Evidence that isn't one of the projects above. */
  note?: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

const dailyAI =
  "Part of my daily workflow: I use it for design, coding, debugging and architecture work.";
const agentEvidence =
  "Used in Scope Creep Detector, which I built and shipped in a 24-hour challenge: a 5-step sequential agent chain on Claude Sonnet with a self-evaluator loop, in Next.js 15 and TypeScript.";

export const skillGroups: SkillGroup[] = [
  {
    name: "AI-assisted engineering",
    skills: [
      { name: "Claude", note: dailyAI },
      { name: "LLM API integration", note: agentEvidence },
      { name: "Agent chains", note: agentEvidence },
      { name: "Self-evaluation loops", note: agentEvidence },
      { name: "Prompt design", usedIn: ["ai-manual-generator"], note: dailyAI },
      { name: "Rapid prototyping", usedIn: ["supersaver"], note: dailyAI },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", usedIn: ["crawlty"] },
      { name: "Next.js", usedIn: ["crawlty", "market-thrive", "supersaver", "opportunity-engine", "offrent", "saffron-city"] },
      { name: "Responsive, accessible UI", usedIn: ["crawlty", "market-thrive"] },
      { name: "CSS design systems", usedIn: ["crawlty", "market-thrive"] },
      { name: "Tailwind CSS", usedIn: ["saffron-city", "opportunity-engine"] },
      { name: "Redux Toolkit" },
      { name: "React Query" },
    ],
  },
  {
    name: "Languages",
    skills: [
      { name: "TypeScript", usedIn: ["market-thrive", "offrent", "saffron-city"] },
      { name: "JavaScript (ES6+)", usedIn: ["crawlty", "market-thrive"] },
      { name: "HTML and CSS", usedIn: ["crawlty", "market-thrive"] },
      { name: "Python (learning)", usedIn: ["opportunity-engine"] },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", usedIn: ["offrent", "saffron-city"] },
      { name: "Express", usedIn: ["saffron-city"] },
      { name: "REST APIs", usedIn: ["opportunity-engine", "saffron-city"] },
      { name: "Django (learning)", usedIn: ["opportunity-engine"] },
      { name: "MongoDB", usedIn: ["ai-manual-generator"] },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git and GitHub" },
      { name: "Docker", usedIn: ["opportunity-engine", "offrent"] },
      { name: "Figma", usedIn: ["supersaver", "ai-manual-generator"] },
      { name: "Vercel" },
      { name: "Netlify" },
    ],
  },
];

/* ---------------------------------------------------------------- experience */

export interface ExperienceItem {
  title: string;
  org: string;
  detail?: string;
  period?: string;
  points?: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: "Frontend developer",
    org: "Market Thrive",
    detail: "Lahore, on-site",
    points: [
      "Build responsive, accessible interfaces with React, Next.js and TypeScript.",
      "Shipped the case study and blog pages, a library-free work carousel and image-quality fixes on markethrive.co.",
    ],
  },
];

export const education: ExperienceItem = {
  title: profile.education.degree,
  org: profile.education.school,
  period: profile.education.period,
};

/* ------------------------------------------------------------------- process */

export const process = [
  {
    title: "Read before writing",
    body: "I start with the codebase, the brief and the constraints, then lay out the options and their trade-offs before picking one.",
  },
  {
    title: "Build with AI in the loop",
    body: "I use Claude every day for design, code, debugging and architecture, and check what it produces against the requirements.",
  },
  {
    title: "Ship complete work",
    body: "I hand over code that runs as-is, with the docs to match. Scope Creep Detector shipped in 24 hours with a full README and build log.",
  },
  {
    title: "Change course quickly",
    body: "When an approach proves wrong, I drop it and move on instead of defending it.",
  },
] as const;
