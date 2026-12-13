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
    "Building full-stack apps, REST APIs and transit routing algorithms in C#, TypeScript, Python and Dart, with tests behind the core logic. Grounded in Computer Science & Mathematics coursework and day-to-day retail tech implementation work.",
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
      { name: "Git & GitHub", tag: "VCS" },
      { name: "Vercel Serverless & Docker", tag: "Deploy" },
      { name: "SQLite & Local Persistence", tag: "Storage" },
      { name: "Linux / Bash & CLI Tooling", tag: "OS / Shell" },
    ],
  },
];

// status.tone: "live" (green), "wip" (amber), or "neutral"
export const projects = [
  {
    id: "siteline",
    title: "SiteLine — Retail Rollout Tracking",
    subtitle: "Planning & tracking platform for multi-store retail rollouts",
    status: { label: "Prototype", tone: "wip" },
    skillGroups: ["systems", "fullstack", "infra"],
    repoUrl: "https://github.com/DeathSurvivor02/siteline",
    description:
      "A self-initiated platform for planning multi-store retail rollouts, built on my own time with sample data and inspired by retail POS implementation work. Combines a C# WPF desktop app, a Node.js roster importer and a React dashboard on PostgreSQL.",
    flow: [
      { label: "Roster Importer", sub: "CSV / Excel → SQL" },
      { label: "C# WPF App", sub: "Stores & work orders" },
      { label: "PostgreSQL", sub: "Migrations & views" },
    ],
    notes: [
      "Store directory, work orders colour-coded by type, and a 4-5-4 retail fiscal calendar.",
      "Landlord compliance rules per mall: insurance, union labour and delivery windows.",
      "Normalized PostgreSQL schema with 8 versioned migrations, indexes and reporting views.",
      "Node.js importer loading store rosters from CSV and Excel, plus a React + TypeScript dashboard.",
    ],
    stack: ["C# / .NET (WPF)", "PostgreSQL", "React", "TypeScript", "Node.js", "Docker"],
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
      { label: "Express API", sub: "Routes & CORS" },
      { label: "Riot / Stats API", sub: "JSON match payload" },
    ],
    notes: [
      "Express router handling parameterized player lookup (/api/player/:name/:tag) and match history routes.",
      "Stateless serverless export designed for Vercel Node runtime deployment.",
      "Uses the Henrik or Riot API depending on which key is set, and serves demo data when neither is.",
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
      "Offline transit routing in Flutter: finds multi-hop trips with transfers, schedule windows and walking links, using the Connection Scan Algorithm and time-dependent A* on a bundled local SQLite database.",
    flow: [
      { label: "Flutter Client", sub: "Origin → destination" },
      { label: "CSA / A* Engine", sub: "Background isolate" },
      { label: "OSM Map Canvas", sub: "Vector polyline" },
    ],
    notes: [
      "Connection Scan Algorithm and time-dependent A* run in background isolates, off the UI thread.",
      "SQLite R*Tree spatial index for fast nearby-stop lookups. SQLCipher encryption is written but not enabled yet.",
      "Webster signal-delay model applied to route timings at intersections.",
      "9 unit, widget and golden test files covering routing, spatial indexing and UI logic.",
    ],
    stack: ["Dart", "Flutter", "SQLite", "Graph Search (CSA, A*)", "OpenStreetMap"],
    demo: "transit",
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
