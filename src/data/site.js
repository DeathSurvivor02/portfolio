// All site content lives here so copy can be edited without touching layout.

export const profile = {
  name: "Ean Bynoe",
  role: "Software Engineer",
  email: "eanbynoe@gmail.com",
  github: "https://github.com/DeathSurvivor02",
  githubLabel: "github.com/DeathSurvivor02",
  linkedin: "https://www.linkedin.com/in/ean-bynoe",
  location: "Toronto, ON",
  availability: "Open to new grad roles · Graduating Spring 2027",
  summary:
    "Engineering full-stack inventory platforms, REST APIs, automated developer telemetry daemons, and algorithmic transit routing engines. Grounded in Computer Science & Mathematics with production C#, TypeScript, Python, and C/C++.",
  facts: [
    { label: "Based in", value: "Toronto, Ontario" },
    { label: "Studying", value: "Software Engineering Technology (Co-op), Centennial College" },
    { label: "Background", value: "Computer Science & Mathematics, UWI Cave Hill" },
    { label: "Core stack", value: "C# · TypeScript · Python · Dart" },
    { label: "Available", value: "Spring 2027" },
  ],
};

export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  {
    id: "systems",
    title: "Backend & Systems",
    skills: [
      { name: "C# (.NET 8, WPF, LINQ)", tag: "Enterprise" },
      { name: "Node.js & Express REST", tag: "Backend API" },
      { name: "Python (Discord / Async)", tag: "Automation" },
      { name: "C / C++ (Memory & Wasm)", tag: "Systems" },
      { name: "TypeScript / JavaScript", tag: "Core" },
      { name: "Kotlin", tag: "JVM / Backend" },
      { name: "OAuth 2.0 / JWT", tag: "Auth" },
      { name: "SQL (PostgreSQL, Neon, MS SQL)", tag: "Relational" },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Mobile",
    skills: [
      { name: "React & Vite", tag: "Web UI" },
      { name: "Flutter (Dart)", tag: "Cross-Platform" },
      { name: "React Native (Expo)", tag: "Mobile" },
      { name: "Graph Search & Routing (A*)", tag: "Algorithms" },
      { name: "ASP.NET Core & EF Core", tag: "ORM / MVC" },
      { name: "OpenStreetMap & GeoJSON", tag: "Mapping" },
    ],
  },
  {
    id: "infra",
    title: "Infra, Data & Tooling",
    skills: [
      { name: "Git & GitHub Actions CI", tag: "VCS / CI" },
      { name: "Vercel Serverless & Docker", tag: "Deploy" },
      { name: "SQLite & Local Persistence", tag: "Storage" },
      { name: "Amazon Web Services (AWS)", tag: "Cloud" },
      { name: "Google Cloud Platform", tag: "Cloud" },
      { name: "Linux / Bash & CLI Tooling", tag: "OS / Shell" },
    ],
  },
];

// status.tone: "live" (green), "wip" (amber), or "neutral"
export const projects = [
  {
    id: "siteline",
    title: "SiteLine — Retail Rollout Tracking",
    subtitle: "Store directory, work orders, 4-5-4 fiscal calendar & landlord compliance",
    status: { label: "Prototype", tone: "wip" },
    skillGroups: ["systems", "fullstack", "infra"],
    repoUrl: "https://github.com/DeathSurvivor02/siteline",
    description:
      "A self-initiated retail rollout tracking platform built with sample data, combining a C# WPF desktop client, CSV roster importer, and React dashboard backed by Neon PostgreSQL.",
    flow: [
      { label: "Roster Importer", sub: "CSV store sync" },
      { label: "C# / Node Engine", sub: "Work orders & 4-5-4" },
      { label: "Neon PostgreSQL", sub: "Rollout & rules DB" },
    ],
    notes: [
      "Unified single-window layout with inline Overview, Store Directory, 4-5-4 Calendar, Landlord Compliance, and Settings.",
      "60-30-10 color system with 5 gray-free themes, Light/Dark modes, and Glass/Solid surface styling.",
      "CSV roster importer and PostgreSQL/Neon schema tracking store lifecycle stages and work orders.",
      "Interactive live UI preview running entirely on fictional sample fleet data.",
    ],
    stack: ["C# / .NET", "React", "TypeScript", "PostgreSQL (Neon)", "CSV Importer", "Docker"],
    demo: "siteline",
  },
  {
    id: "valorant-api",
    title: "Valorant-API",
    subtitle: "Player profile, match telemetry & game data REST interface",
    status: { label: "Active", tone: "neutral" },
    skillGroups: ["systems", "infra"],
    repoUrl: "https://github.com/DeathSurvivor02/Valorant-API",
    description:
      "A lightweight Node.js and Express REST service exposing structured player profiles, competitive rank metadata, and match statistics for client applications and Discord bots.",
    flow: [
      { label: "Client / Bot", sub: "GET /api/player" },
      { label: "Express Gateway", sub: "CORS & rate limiter" },
      { label: "Riot / Stats API", sub: "JSON match payload" },
    ],
    notes: [
      "Express router handling parameterized player lookup (/api/player/:name/:tag) and match history routes.",
      "Stateless serverless export designed for Vercel Node runtime deployment.",
      "Rate-limit guard middleware protecting upstream Riot developer token quotas.",
      "JSON normalization layer formatting raw match telemetry for frontend and bot consumers.",
    ],
    stack: ["JavaScript", "Node.js", "Express", "REST API", "CORS", "Vercel Serverless"],
    demo: "valorant",
  },
  {
    id: "transit-routing",
    title: "Transit Routing Engine",
    subtitle: "Multi-modal pathfinding engine & cross-platform mobile client",
    status: { label: "In development", tone: "wip" },
    skillGroups: ["fullstack", "systems"],
    repoUrl: "https://github.com/DeathSurvivor02/Transit-Routing-Engine",
    liveUrl: "https://web-preview-rose.vercel.app",
    description:
      "Algorithmic transit routing service resolving multi-hop transfers, schedule windows, and walking links across transit nodes, paired with a Flutter mobile client rendering vector route polylines.",
    flow: [
      { label: "Flutter Client", sub: "Origin → destination" },
      { label: "A* Graph Engine", sub: "Transfer weights" },
      { label: "OSM Map Canvas", sub: "Vector polyline" },
    ],
    notes: [
      "Adjacency graph modeling municipal stations, express corridors, and platform transfer penalties.",
      "Modified A* search weighting real-time departure headways and transfer walk times.",
      "Stateless routing response returning serialized hop sequences and polyline coordinates.",
      "Flutter cross-platform UI rendering interactive transit overlays on OpenStreetMap tiles.",
    ],
    stack: ["Dart", "Flutter", "Graph Search (A*)", "Node.js", "OpenStreetMap", "GeoJSON"],
    demo: "transit",
  },
  {
    id: "personal-dashboard",
    title: "Personal Dashboard",
    subtitle: "Desktop command center for POS support, R&D & daily widgets",
    status: { label: "Active", tone: "neutral" },
    skillGroups: ["systems", "fullstack"],
    repoUrl: "https://github.com/DeathSurvivor02/personal-dashboard",
    description:
      "Modular desktop command center built in Rust with Dioxus combining YM Inc. POS support ticket tracking, active R&D notes, and live GitHub, Chess.com, and Daily Wordle widgets.",
    flow: [
      { label: "Dioxus Shell", sub: "Sidebar & filters" },
      { label: "Rust State Core", sub: "Tasks & deadlines" },
      { label: "R&D / API Sync", sub: "GitHub & notes" },
    ],
    notes: [
      "Rust desktop shell using Dioxus 0.6 with minimal memory footprint and reactive state.",
      "YM Inc. POS support Kanban & incident log alongside academic assignment progress tracking.",
      "Dedicated R&D simulation hub documenting fixed-timestep and multi-threading strategies.",
      "Built-in focus utilities, scratchpad, and external API widgets.",
    ],
    stack: ["Rust", "Dioxus", "Serde", "Chrono", "HTML / Tailwind", "Desktop App"],
    demo: null,
  },
];

export const timeline = [
  {
    kind: "Work",
    period: "June 2026 — Present",
    current: true,
    title: "POS Project Implementation Support",
    org: "YM Inc. · Toronto",
    body: "Support POS rollouts across retail stores, triaging live incidents and coordinating store-level deployments.",
  },
  {
    kind: "Work",
    period: "2025",
    title: "Operations Intern (Short-Term)",
    org: "Marsh Canada · Toronto",
    body: "Analyzed operational data across business units and maintained process documentation.",
  },
  {
    kind: "Education",
    period: "2024 — Present",
    current: true,
    title: "Software Engineering Technology (Co-op)",
    org: "Centennial College · Toronto",
    body: "Advanced diploma specializing in full-cycle software architecture, advanced databases, Java programming, web systems, and software QA methodology.",
  },
  {
    kind: "Work",
    period: "2022 — 2024",
    title: "Customer Operations & Retail POS Specialist",
    org: "Popular Discounts",
    body: "Maintained fast-paced electronic Point of Sale checkout stations, handled inventory reconciliation, resolved checkout hardware faults, and communicated effectively under time constraints.",
  },
  {
    kind: "Education",
    period: "2021 — 2023",
    title: "Computer Science & Mathematics (B.Sc. coursework, completed through Year 3)",
    org: "UWI Cave Hill · Barbados",
    body: "Coursework in Data Structures & Algorithms, Object-Oriented Programming (Java), Systems Programming (C++), Calculus I & II, and Discrete Math.",
  },
];

export const certifications = [
  { name: "C++ Encryption & Decryption", done: true },
  { name: "Programming for Everybody (Python)", done: true },
  { name: "IBM Cybersecurity Analyst Specialization", done: false },
];
