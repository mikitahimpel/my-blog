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
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mikita-himpel-950088147" },
    { label: "Email", href: "mailto:mikita.himpel@gmail.com" },
    { label: "Resume", href: "/mikita-himpel-resume.pdf" },
  ],
};

export type Project = {
  title: string;
  host: string;
  href: string;
  text: string;
};

export const projects: Project[] = [
  {
    title: "Warmbuild",
    host: "warmbuild.dev",
    href: "https://warmbuild.dev/",
    text: "Shared compilation cache for Xcode. About half the work per local build and ~2× faster CI, so many agents can build one iOS app at once. Free for open source and during the beta.",
  },
  {
    title: "Ourio",
    host: "ourio.app",
    href: "https://ourio.app/",
    text: "Free iPhone app for couples: share a cozy room and a cat named Mochi, and send a pet, a drawing or a note that lands on your partner's Lock Screen.",
  },
  {
    title: "SeeLater",
    host: "seelater.link",
    href: "https://seelater.link/",
    text: "Collects the links you save and the tabs you leave open on iPhone, Zen, Firefox and Safari into one searchable place, with a short summary of each.",
  },
  {
    title: "Memoxia",
    host: "memoxia.com",
    href: "https://memoxia.com/",
    text: "AI-powered language learning app: add vocabulary you actually encounter and practice it through adaptive spaced repetition across nine languages.",
  },
];

export const experience = [
  {
    company: "Capital.com",
    role: "Senior Software Engineer · trading platform",
    period: "2022 — Present",
    points: [
      "Proposed and led the migration of a ~1M LOC Angular monorepo (~50 engineers) from Webpack to esbuild, and of Storybook to Vite, through rollout across apps: <strong>CI builds 10→4 min</strong>, <strong>Storybook 10→2.5 min</strong>, and HMR in local development for the first time.",
      "Cut <strong>CI linting from 12 to 2 min</strong> and <strong>dev server memory from 12 to 6 GB</strong>; made <strong>Storybook tests 3.5× faster</strong> across 1000+ stories; sped up E2E, unit tests and Git hooks; improved Nx and shared configs.",
      "Built <strong>CLI tools</strong>, a <strong>Chrome debugging extension</strong> and <strong>coding-agent skills</strong> that the team uses.",
      "Own the frontend of the upcoming <strong>spot crypto product</strong> in the Capital.com app, including desktop web: home, portfolio, purchases, trading, charts, watchlists, news, transfers, statements, terms and admin.",
      "<strong>Designed the architecture of all crypto modules</strong>, including licence handling and a <strong>transfers solution</strong> shared with the banking and trading-account teams.",
      "Turn crypto designs into requirements, define what we need from the backend, agree on changes with other teams, and verify the product after the market data team's setup.",
      "Launched the mobile web platform as its <strong>sole technical owner</strong>, from SSO and deep links to CI/CD: a no-install alternative to the Cordova app and a new acquisition channel.",
      "Designed how <strong>desktop and mobile web apps are served from one URL</strong> through a new routing service, each with <strong>independent releases, rollout weights</strong> and rollback; did all the DevOps: CDN, builds, assets.",
      "Designed a Playwright E2E framework with custom coverage tooling together with the frontend architect.",
      "<strong>Designed the lazy-loading architecture for popups</strong> and led the migration of ~50 modules to it, coordinating the change across teams: <strong>1.5–2 MB cut from the main bundle</strong>.",
      "<strong>Designed and built the client side of an encrypted binary protocol</strong> over WebSocket from the backend contract: transport abstractions, fallbacks, client-server time sync and batching; helped harden the backend side.",
      "<strong>Designed an in-house consent SDK</strong> for the mobile app and the website (Consent Mode, ATT), which unblocked marketing campaigns and App Store releases.",
      "Designed the Figma → GitLab CI design-token pipeline with automated MRs, which enabled a full app redesign.",
    ],
  },
  {
    company: "Banuba (sister company to Capital.com)",
    role: "Software Engineer",
    period: "2022",
    points: [
      "Shipped a <strong>WebAssembly liveness-detection library</strong> for the web at a computer-vision company.",
      "Researched approaches to working with <strong>WebRTC</strong> and validated prototypes with the CTO.",
    ],
  },
  {
    company: "Neotix Finance",
    role: "Frontend Developer",
    period: "2021 — 2022",
    points: ["React and TypeScript, Web3 dApps."],
  },
  {
    company: "EPAM Systems",
    role: "Software Engineer",
    period: "Aug 2019 — Jan 2021",
    points: ["Enterprise frontend, React and TypeScript."],
  },
];

export const skills = [
  "TypeScript",
  "Angular",
  "React",
  "Build Systems",
  "Nx",
  "Vite",
  "Storybook",
  "Playwright",
  "Performance",
  "Design Systems",
  "WebSocket",
  "WebAssembly",
  "AI Workflows",
];
