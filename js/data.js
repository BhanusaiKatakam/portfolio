/*
 * Single source of truth for the whole site.
 * Every mode (Overview, Developer, Creative) renders from this object,
 * so editing content here updates all three views.
 */
window.PORTFOLIO = {
  name: "Bhanusai Katakam",
  initials: "BK",
  role: "Backend-Focused Full-Stack Engineer · Tech Lead",
  shortRole: "Tech Lead",
  company: "Zino Technologies",
  location: "Bengaluru, India",
  email: "bhanusaikatakam@gmail.com",
  linkedin: "https://linkedin.com/in/bhanusai-katakam",
  github: "", // e.g. "https://github.com/your-handle" — link appears once set
  resumeUrl: "assets/Bhanusai_Katakam_Resume.pdf", // set to "" to hide the download links
  resumeFile: "Bhanusai_Katakam_Resume.pdf",

  // *asterisks* mark the emphasised words in the Overview headline
  headline: "I build the backend other teams build their apps on — and the *AI agents* that work inside it.",

  tagline:
    "I build the backend for a multi-tenant low-code and AI agent platform — Go, PostgreSQL, NATS JetStream, Kubernetes — and lead the team that ships it.",

  summary: [
    "I'm a backend-focused engineer with four years at a product company, promoted twice from SDE to Tech Lead. Today I lead a nine-person group and own backend architecture for a multi-tenant low-code and AI agent platform.",
    "Most of my work lives in Go and PostgreSQL on Kubernetes and Azure, with NATS JetStream carrying the events in between. I also own the production AI layer: MCP tool calling, RBAC-scoped RAG, multi-agent workflows with human sign-off, and the token cost controls that keep it affordable.",
    "I care about systems that stay boring under load: clear service boundaries, versioned contracts, and queries that have been measured rather than guessed at.",
  ],

  stats: [
    {
      value: "99.9%",
      label: "faster run-list query",
      detail: "8.3 s → ~6 ms across 3,700 runs (local benchmark)",
    },
    {
      value: "−90%",
      label: "cost per agent run",
      detail: "$1.29 → $0.13 with no drop in eval pass rates",
    },
    {
      value: "9",
      label: "engineers led",
      detail: "4 platform engineers and 5 implementation engineers",
    },
    {
      value: "5",
      label: "tenants on one backend",
      detail: "New tenant applications ship with no new backend code",
    },
  ],

  comparisons: [
    {
      title: "Pipeline run-list query",
      note: "PostgreSQL schema, query and index work · 3,700 runs · local benchmark",
      before: { text: "8.3 s", value: 8300 },
      after: { text: "~6 ms", value: 6 },
      headline: "99.9% faster",
    },
    {
      title: "Cost per agent run",
      note: "Moved to Sonnet at low effort with no drop in eval pass rates",
      before: { text: "$1.29", value: 1.29 },
      after: { text: "$0.13", value: 0.13 },
      headline: "90% cheaper",
    },
    {
      title: "Input tokens per run",
      note: "Prompt caching · up to 90% discount on cached tokens from turn two",
      before: { text: "100%", value: 100 },
      after: { text: "~61%", value: 61 },
      headline: "~39% fewer",
    },
  ],

  experience: {
    company: "Zino Technologies Pvt Ltd",
    location: "Bengaluru, Karnataka",
    about:
      "Product company building a low-code platform on which client organizations build enterprise applications and deploy autonomous AI agents against their own data.",
    roles: [
      { title: "Tech Lead", period: "Feb 2026 – Present", current: true },
      { title: "Senior Software Development Engineer", period: "Jun 2024 – Jan 2026" },
      { title: "Software Development Engineer", period: "Jan 2023 – May 2024" },
    ],
    leadershipAreas: ["Team", "Architecture", "Standards", "Mentoring"],
    leadership: [
      "Lead 9 people — 4 platform engineers and 5 implementation engineers — across backend architecture, sprint delivery and client rollout.",
      "Own architecture for the Go and PostgreSQL backend: service boundaries, API contracts, data models and event flows.",
      "Set backend API and database standards as final reviewer on backend pull requests.",
      "Mentor engineers through design walkthroughs and review; convert client requirements into technical designs with product and implementation teams.",
    ],
  },

  projects: [
    {
      id: "application-builder",
      name: "Application Builder",
      subtitle: "Low-code application & AI agent platform",
      blurb:
        "A metadata-driven, multi-tenant runtime: one backend renders records, charts, calendars, Kanban and tabbed views from stored configuration.",
      metric: { value: "8.3 s → 6 ms", label: "pipeline run-list query" },
      stack: ["Go", "PostgreSQL", "MySQL", "NATS JetStream", "Python", "Docker", "Kubernetes", "Azure"],
      highlights: [
        "Architected the platform backend in Go and PostgreSQL, containerized with Docker and deployed on Kubernetes on Azure.",
        "Designed a metadata-driven multi-tenant runtime that ships new tenant applications with no new backend code across 5 tenants.",
        "Cut pipeline run-list query time by 99.9% — 8.3 s to ~6 ms across 3,700 runs (local benchmark) — through schema, query and index optimization.",
        "Introduced NATS JetStream to move record changes, notifications and downstream processing onto asynchronous event streams.",
        "Built REST services for dynamic entity, form and record operations with server-side validation, RBAC enforcement and versioned API contracts.",
        "Added MySQL connectivity so clients run applications against their own databases behind a single data-access interface.",
        "Built the deployment layer that version-pins each tenant application, controls its runtime lifecycle and reports live API and database health.",
        "Delivered Python pipelines and a reusable function layer powering the analytics and reporting surface.",
      ],
    },
    {
      id: "ai-agents",
      name: "AI Agents & LLM Integration",
      subtitle: "Production agent runtime on the Claude API",
      blurb:
        "The AI layer of the platform: MCP tools, autonomous agents with spend caps, RBAC-scoped retrieval and human-in-the-loop workflows.",
      metric: { value: "$1.29 → $0.13", label: "cost per agent run" },
      stack: ["Claude API", "MCP", "Multi-Agent Orchestration", "RAG", "Tool Calling", "Go"],
      highlights: [
        "Built the MCP tool layer so Claude-based agents reach platform data and actions through one standard interface instead of per-integration code.",
        "Cut cost per agent run from $1.29 to $0.13 by moving to Sonnet at low effort with no drop in eval pass rates; added prompt caching for a ~39% input-token reduction.",
        "Delivered the AI Employees runtime — autonomous, interactive and voice agents configured with a charter, model, task queue, autonomy level and daily spend caps.",
        "Implemented RBAC-scoped RAG so retrieval over policy, instruction, example and document knowledge respects each agent's tenant and role boundaries.",
        "Shipped the agentic tool runtime: versioned, publishable tool flows invoked at decision time by webhook, schedule, event, email or form triggers.",
        "Built multi-agent workflows with human-in-the-loop sign-off, and a comparison harness that validates agent runtime changes against a baseline on identical data before release.",
      ],
    },
    {
      id: "application-renderer",
      name: "Application Renderer",
      subtitle: "Runtime rendering engine",
      blurb:
        "The services that deliver application configuration to clients at runtime, so generated applications update without a client release.",
      metric: { value: "No client release", label: "needed to update a generated app" },
      stack: ["Go", "PostgreSQL", "Firebase Cloud Messaging", "REST APIs", "React", "Redux"],
      highlights: [
        "Built the services that deliver application configuration to clients at runtime, so generated applications update without a client release.",
        "Designed configuration-delivery and live data-update APIs with modular, versioned contracts compatible across platform versions.",
        "Tuned configuration-fetch payloads and query patterns to reduce round trips and response size.",
        "Enforced tenant-scoped access checks and input validation on every runtime request.",
        "Implemented push notification delivery on Firebase Cloud Messaging.",
        "Maintained the React and Redux state layer in step with backend contract changes.",
      ],
    },
  ],

  skills: [
    { group: "Languages", items: ["Go", "TypeScript", "JavaScript", "Node.js", "Python", "SQL"] },
    {
      group: "Backend & Architecture",
      items: ["REST APIs", "Microservices", "Event-Driven Systems", "NATS JetStream", "Multi-Tenant Architecture", "RBAC"],
    },
    {
      group: "AI & Agentic Systems",
      items: [
        "Claude API (Anthropic)",
        "Model Context Protocol (MCP)",
        "Multi-Agent Orchestration",
        "Tool Calling",
        "RAG Pipelines",
        "Guardrails & Token Cost Controls",
      ],
    },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Schema Design", "Query Optimization"] },
    { group: "Cloud & DevOps", items: ["Microsoft Azure", "GCP", "Docker", "Kubernetes"] },
    { group: "Frontend (supporting)", items: ["React.js", "Redux"] },
  ],

  education: {
    school: "Yogi Vemana University",
    degree: "B.Sc. — Mathematics, Statistics, Computer Science",
    year: "2020",
    score: "84%",
  },

  // Simplified view of the platform, shown in Developer mode.
  architecture: String.raw`
   clients  (web · mobile · webhooks · schedules · email · forms)
        │   REST · versioned contracts · RBAC · tenant scoping
        ▼
 ┌────────────────────────────────┐        ┌───────────────────────┐
 │  Go platform API               │───────▶│ PostgreSQL            │
 │  metadata-driven runtime       │        │ tenant meta + records │
 │  entities · forms · records    │───────▶│ MySQL (client-owned)  │
 └───────────────┬────────────────┘        └───────────────────────┘
                 │ publish
                 ▼
 ┌────────────────────────────────┐
 │  NATS JetStream                │──▶ notifications · FCM push
 │  record changes · events       │──▶ Python pipelines · analytics
 └───────────────┬────────────────┘
                 │ triggers
                 ▼
 ┌────────────────────────────────┐        ┌───────────────────────┐
 │  Agent runtime (Claude API)    │──MCP──▶│ platform tools        │
 │  AI Employees · multi-agent    │        │ RBAC-scoped RAG       │
 │  spend caps · human sign-off   │        └───────────────────────┘
 └────────────────────────────────┘
        Docker · Kubernetes · Azure          (simplified)
`,
};
