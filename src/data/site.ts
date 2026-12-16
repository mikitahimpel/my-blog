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
    role: "Senior Software Engineer",
    period: "2022 — Present",
    points: [
      "<strong>Webpack on our ~1M LOC Angular monorepo had become a daily bottleneck</strong> — 10-minute CI builds, no HMR, slow Storybook on top. I proposed and ran the migration to esbuild and Vite end-to-end: pilot, validation, rollout across apps. <strong>CI builds went from 10 to 4 minutes</strong>, Storybook from <strong>10 to 2.5</strong>, and HMR landed in dev workflow for the first time.",
      "<strong>Sole technical owner of our new mobile web product</strong> — a no-install, in-browser alternative to the existing Cordova app. Built it end-to-end: CDN strategy, routing, SSO, deep links, CI/CD, tracking integration. Single point of contact for product and marketing. The new channel unlocked acquisition without the app-install friction of the native app.",
      "<strong>Led the modernization of our tracking platform on two fronts.</strong> First: traffic optimization — proposed the work, made the case, drove implementation, <strong>cut tracking traffic by ~30%</strong>. Second: architecture for Consent Mode and ATT compliance, with an in-house Consent SDK unifying web and mobile flows. The compliance work unblocked marketing campaigns and App Store releases that were otherwise gated.",
      "<strong>Redesigned our WebSocket-based client-server communication with a custom binary encrypted protocol on top.</strong> Resolved SSL pinning constraints in the mobile architecture and refactored the networking module top-to-bottom — request batching, error handling, retry strategy — significantly reducing network overhead.",
      "<strong>Designed a lazy-loaded popup architecture and migrated ~50 modules</strong> to it, coordinating the rollout across teams. Result: <strong>1.5–2 MB cut from the main bundle</strong> and a noticeable improvement in first-load times.",
      "<strong>Partnered with our frontend architect to design a Playwright-based E2E testing framework</strong> with custom coverage tooling on top. Led performance optimization across the testing layers — E2E runtime, unit-test speed, TypeScript build performance — improving CI stability and the day-to-day dev cycle.",
      "<strong>Scaled the internal Storybook platform to 1000+ stories.</strong> At that size, memory and performance bottlenecks started biting — shipped custom plugins to address them and keep the design system usable as it grew.",
      "<strong>Designed the cross-functional design-token process from scratch</strong> — what designers do in Figma, how changes flow into the repo, how engineering integrates them — and built the supporting Figma → GitLab → CI/CD pipeline with automated merge requests. This unblocked the full application redesign that followed.",
      "<strong>Drove the team's AI adoption</strong>: 1:1 onboarding sessions, internal best-practice guides, skill configurations tuned to our codebase, and ongoing Q&A in team channels. The result is AI tooling that's actually used day-to-day, not just installed and forgotten.",
    ],
  },
  {
    company: "Banuba (sister company to Capital.com)",
    role: "Software Engineer",
    period: "2022",
    points: [
      "<strong>Partnered with the CTO on prototype validation</strong> in a computer-vision startup; we discussed technical design and shared architectural decisions throughout.",
      "Built a <strong>liveness detection library as a WebAssembly wrapper</strong> for web integration.",
    ],
  },
  {
    company: "Neotix Finance",
    role: "Frontend Developer",
    period: "2021 — 2022",
    points: [
      "Developed React and TypeScript product features, including Web3 applications.",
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
