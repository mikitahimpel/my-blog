export const site = {
  name: "Mikita Himpel",
  handle: "mikitahimpel",
  role: "Senior Software Engineer",
  location: "Warsaw, Poland",
  description:
    "Senior software engineer focused on platform engineering, frontend architecture, and build systems.",
  email: "mikita.himpel@gmail.com",
  social: [
    { label: "GitHub", href: "https://github.com/mikitahimpel" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mikitahimpel" },
    { label: "Email", href: "mailto:mikita.himpel@gmail.com" },
  ],
};

export const projects = [
  {
    title: "Memoxia",
    href: "https://memoxia.com/",
    text: "AI-powered language learning app: add vocabulary you actually encounter and practice it through adaptive spaced repetition across nine languages.",
  },
  {
    title: "How bundling works",
    href: "https://mikitahimpel.github.io/how-bundling-works/",
    text: "Interactive playground that visualizes how JavaScript bundlers operate — a Rollup-powered module graph editor demonstrating code splitting, dynamic imports, and tree shaking in real time.",
  },
];

export const experience = [
  {
    company: "Capital.com",
    role: "Senior Software Engineer",
    period: "2022 — Present",
    points: [
      "Led migration of a ~1M+ LOC Angular platform from webpack to esbuild and Storybook to Vite, roughly doubling build speed.",
      "Architected the single-URL strategy for desktop and mobile web (CDN, routing, assets) and owned the new mobile web app end to end.",
      "Scaled the internal Storybook design system across hundreds of components and built custom plugins to resolve memory and performance bottlenecks.",
      "Drove consent / ATT implementation across web and mobile, replacing a third-party SDK with an internal cross-platform flow.",
      "Co-designed E2E testing architecture and custom coverage tooling; led TypeScript and test performance investigations.",
    ],
  },
  {
    company: "Banuba",
    role: "Software Engineer",
    period: "2022",
    points: [
      "Worked directly with the CTO on prototypes and product hypothesis validation at a computer vision startup.",
      "Built a liveness detection library as a WebAssembly wrapper for web integration.",
    ],
  },
  {
    company: "Neotix Finance",
    role: "Frontend Developer",
    period: "2021 — 2022",
    points: [
      "Developed React-based web applications using Web3 technologies.",
    ],
  },
  {
    company: "EPAM Systems",
    role: "Software Engineer",
    period: "2019 — 2021",
    points: [
      "Worked on enterprise frontend systems using React, TypeScript, and LitElement.",
    ],
  },
];

export const nowItems = [
  "Working on platform and frontend infrastructure at Capital.com.",
  "Building Memoxia — an AI-powered spaced-repetition vocabulary app.",
  "Writing about build systems, bundling, and how the web ships.",
];

export const skills = [
  "TypeScript",
  "Angular",
  "React",
  "Build Systems",
  "Nx",
  "Vite",
  "Webpack",
  "Performance",
  "Design Systems",
  "WebAssembly",
];
