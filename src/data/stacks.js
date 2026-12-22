export const STACK_CATEGORIES = [
  { id: "all", label: "All Tracks" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Runtime" },
  { id: "fullstack", label: "Full-Stack" },
];

export const STACKS = [
  {
    id: "html-css",
    code: "01",
    category: "frontend",
    name: "HTML5 & CSS3",
    shortName: "HTML & CSS",
    tagline: "Semantic DOM, accessibility, cascade layers, Grid, Flexbox & rendering",
    description:
      "Core web document architecture—semantic markup, ARIA, form mechanics, specificity, Flexbox/Grid layout engines, container queries, and Core Web Vitals.",
    accentHex: "#FF4D1A",
    ringColor: "#FF4D1A",
    tagText: "MARKUP & LAYOUT",
    topics: [
      "Semantic HTML5",
      "ARIA & Accessibility",
      "Cascade & Specificity",
      "Flexbox & CSS Grid",
      "Container Queries",
      "CRP & CLS Tuning",
    ],
  },
  {
    id: "javascript",
    code: "02",
    category: "frontend",
    name: "JavaScript (ES6+)",
    shortName: "JavaScript",
    tagline: "Execution context, closures, prototypes, event loop, V8 & async patterns",
    description:
      "Deep runtime mastery asked in coding rounds—lexical scope, `this` binding, microtasks vs macrotasks, memory management, Proxy/Reflect, and security.",
    accentHex: "#EAB308",
    ringColor: "#EAB308",
    tagText: "LANGUAGE CORE",
    topics: [
      "Closures & TDZ",
      "Prototypes & `this`",
      "Event Loop & Promises",
      "V8 & Memory Leaks",
      "Generators & Proxy",
      "Web Workers & Streams",
    ],
  },
  {
    id: "reactjs",
    code: "03",
    category: "frontend",
    name: "React.js",
    shortName: "React.js",
    tagline: "Hooks, Fiber reconciliation, concurrent rendering, RSC & performance",
    description:
      "Component architecture from fundamentals to internals—state lifecycles, custom hooks, stale closures, Fiber diffing, Suspense, transitions, and SSR hydration.",
    accentHex: "#3B82F6",
    ringColor: "#3B82F6",
    tagText: "UI FRAMEWORK",
    topics: [
      "Hooks & State",
      "Fiber Reconciliation",
      "Concurrent Rendering",
      "Custom Hooks",
      "Server Components",
      "Hydration & Perf",
    ],
  },
  {
    id: "nodejs",
    code: "04",
    category: "backend",
    name: "Node.js",
    shortName: "Node.js",
    tagline: "libuv phases, streams & backpressure, clustering, workers & runtime safety",
    description:
      "Server-side JavaScript internals—CommonJS vs ESM, EventEmitter, Transform streams, AsyncLocalStorage, worker threads, graceful shutdown, and memory profiling.",
    accentHex: "#22C55E",
    ringColor: "#22C55E",
    tagText: "SERVER RUNTIME",
    topics: [
      "libuv Event Loop",
      "Streams & Backpressure",
      "Worker Threads",
      "AsyncLocalStorage",
      "Cluster & Signals",
      "Heap & Security",
    ],
  },
  {
    id: "mern",
    code: "05",
    category: "fullstack",
    name: "MERN Stack",
    shortName: "MERN Stack",
    tagline: "MongoDB, Express.js, React & Node.js end-to-end production systems",
    description:
      "Full-stack application engineering—Mongoose schemas, indexing & aggregation, Express middleware, JWT rotation, React data flows, Redis caching, and scaling.",
    accentHex: "#14B8A6",
    ringColor: "#14B8A6",
    tagText: "FULL-STACK",
    topics: [
      "MongoDB Aggregation",
      "Mongoose Indexing",
      "Express Middleware",
      "React + API Sync",
      "JWT & Cookie Auth",
      "Production Scaling",
    ],
  },
  {
    id: "frontend",
    code: "06",
    category: "frontend",
    name: "Frontend Engineering",
    shortName: "Frontend Systems",
    tagline: "Browser internals, state architecture, Core Web Vitals, caching & security",
    description:
      "Cross-framework frontend engineering—Critical Rendering Path, INP/LCP optimization, Service Workers, SSR/ISR, micro-frontends, CSP, and testing strategy.",
    accentHex: "#F97316",
    ringColor: "#F97316",
    tagText: "ARCHITECTURE",
    topics: [
      "Critical Render Path",
      "Core Web Vitals",
      "State & Caching",
      "SSR / Streaming",
      "Service Workers",
      "CSP & XSS Defense",
    ],
  },
  {
    id: "backend",
    code: "07",
    category: "backend",
    name: "Backend Engineering",
    shortName: "Backend Systems",
    tagline: "REST/GraphQL/gRPC, databases, Redis, queues, distributed locking & SLOs",
    description:
      "Scalable backend design—ACID isolation, B-tree indexing, sharding, OAuth 2.0, token-bucket rate limiting, Saga/Outbox patterns, and OpenTelemetry.",
    accentHex: "#6366F1",
    ringColor: "#6366F1",
    tagText: "SYSTEM DESIGN",
    topics: [
      "REST, GraphQL & gRPC",
      "SQL Indexing & ACID",
      "Redis & Rate Limits",
      "Queues & Saga",
      "OAuth 2.0 & RBAC",
      "Tracing & Sharding",
    ],
  },
];

export const TIERS = [
  {
    id: "basic",
    label: "Basic",
    subtitle: "Core Fundamentals & Mental Models",
    description:
      "Essential interview questions covering syntax, core mechanics, everyday patterns, and foundational concepts.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 45,
    passingPercent: 70,
  },
  {
    id: "medium",
    label: "Medium",
    subtitle: "Applied Engineering & Edge Cases",
    description:
      "Scenario-based interview questions on debugging, architecture, state, async flows, and common production pitfalls.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 55,
    passingPercent: 70,
  },
  {
    id: "hard",
    label: "Hard",
    subtitle: "Advanced Internals & System Design",
    description:
      "Senior-level interview challenges on runtime internals, performance tuning, security, concurrency, and scale.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 60,
    passingPercent: 70,
  },
];

export function getStackById(stackId) {
  return STACKS.find((s) => s.id === stackId) || null;
}

export function getTierById(tierId) {
  return TIERS.find((t) => t.id === tierId) || null;
}
