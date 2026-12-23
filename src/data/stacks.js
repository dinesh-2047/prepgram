export const STACK_CATEGORIES = [
  { id: "all", label: "All (7)" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full-Stack" },
];

export const STACKS = [
  {
    id: "html-css",
    code: "01",
    category: "frontend",
    name: "HTML5 & CSS3",
    shortName: "HTML & CSS",
    tagline: "Semantics, Grid & Cascade",
    accentHex: "#C8FF00",
    ringColor: "#C8FF00",
  },
  {
    id: "javascript",
    code: "02",
    category: "frontend",
    name: "JavaScript (ES6+)",
    shortName: "JavaScript",
    tagline: "Closures, Event Loop & V8",
    accentHex: "#F59E0B",
    ringColor: "#F59E0B",
  },
  {
    id: "reactjs",
    code: "03",
    category: "frontend",
    name: "React.js",
    shortName: "React.js",
    tagline: "Hooks, Fiber & Concurrent UI",
    accentHex: "#4F6BFF",
    ringColor: "#4F6BFF",
  },
  {
    id: "nodejs",
    code: "04",
    category: "backend",
    name: "Node.js",
    shortName: "Node.js",
    tagline: "libuv, Streams & Workers",
    accentHex: "#22C55E",
    ringColor: "#22C55E",
  },
  {
    id: "mern",
    code: "05",
    category: "fullstack",
    name: "MERN Stack",
    shortName: "MERN Stack",
    tagline: "Mongo, Express, React & Node",
    accentHex: "#C8FF00",
    ringColor: "#C8FF00",
  },
  {
    id: "frontend",
    code: "06",
    category: "frontend",
    name: "Frontend Engineering",
    shortName: "Frontend Systems",
    tagline: "Rendering, CWV & Security",
    accentHex: "#FB7185",
    ringColor: "#FB7185",
  },
  {
    id: "backend",
    code: "07",
    category: "backend",
    name: "Backend Engineering",
    shortName: "Backend Systems",
    tagline: "APIs, Indexing & Queues",
    accentHex: "#4F6BFF",
    ringColor: "#4F6BFF",
  },
];

export const TIERS = [
  {
    id: "basic",
    label: "Basic",
    description: "Core syntax, fundamentals, and mental models.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 45,
    passingPercent: 70,
  },
  {
    id: "medium",
    label: "Medium",
    description: "Real-world engineering, debugging, and edge cases.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 55,
    passingPercent: 70,
  },
  {
    id: "hard",
    label: "Hard",
    description: "Runtime internals, performance, security, and scale.",
    targetPrepCount: 105,
    quizCount: 100,
    timeLimitMinutes: 60,
    passingPercent: 70,
  },
];

export const STACK_TIER_COUNTS = {
  "html-css": { basic: 111, medium: 105, hard: 105 },
  javascript: { basic: 105, medium: 112, hard: 105 },
  reactjs: { basic: 105, medium: 115, hard: 105 },
  nodejs: { basic: 105, medium: 115, hard: 105 },
  mern: { basic: 105, medium: 123, hard: 115 },
  frontend: { basic: 105, medium: 105, hard: 105 },
  backend: { basic: 105, medium: 110, hard: 105 },
};

export const TOTAL_PREP_QUESTIONS = Object.values(STACK_TIER_COUNTS).reduce(
  (sum, c) => sum + c.basic + c.medium + c.hard,
  0
);

export function getStackById(stackId) {
  return STACKS.find((s) => s.id === stackId) || null;
}

export function getTierById(tierId) {
  return TIERS.find((t) => t.id === tierId) || null;
}
