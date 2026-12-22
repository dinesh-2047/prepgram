const PREP_LOADERS = {
  "html-css": {
    basic: () => import("./html-css-basic").then((m) => m.QUESTIONS),
    medium: () => import("./html-css-medium").then((m) => m.QUESTIONS),
    hard: () => import("./html-css-hard").then((m) => m.QUESTIONS),
  },
  javascript: {
    basic: () => import("./javascript-basic").then((m) => m.QUESTIONS),
    medium: () => import("./javascript-medium").then((m) => m.QUESTIONS),
    hard: () => import("./javascript-hard").then((m) => m.QUESTIONS),
  },
  reactjs: {
    basic: () => import("./reactjs-basic").then((m) => m.QUESTIONS),
    medium: () => import("./reactjs-medium").then((m) => m.QUESTIONS),
    hard: () => import("./reactjs-hard").then((m) => m.QUESTIONS),
  },
  nodejs: {
    basic: () => import("./nodejs-basic").then((m) => m.QUESTIONS),
    medium: () => import("./nodejs-medium").then((m) => m.QUESTIONS),
    hard: () => import("./nodejs-hard").then((m) => m.QUESTIONS),
  },
  mern: {
    basic: () => import("./mern-basic").then((m) => m.QUESTIONS),
    medium: () => import("./mern-medium").then((m) => m.QUESTIONS),
    hard: () => import("./mern-hard").then((m) => m.QUESTIONS),
  },
  frontend: {
    basic: () => import("./frontend-basic").then((m) => m.QUESTIONS),
    medium: () => import("./frontend-medium").then((m) => m.QUESTIONS),
    hard: () => import("./frontend-hard").then((m) => m.QUESTIONS),
  },
  backend: {
    basic: () => import("./backend-basic").then((m) => m.QUESTIONS),
    medium: () => import("./backend-medium").then((m) => m.QUESTIONS),
    hard: () => import("./backend-hard").then((m) => m.QUESTIONS),
  },
};

export async function getPrepTierQuestions(stackId, tierId) {
  const loader = PREP_LOADERS?.[stackId]?.[tierId];
  if (!loader) return [];
  return loader();
}

export async function getPrepStackDatasets(stackId) {
  const stackLoaders = PREP_LOADERS?.[stackId];
  if (!stackLoaders) return null;
  const [basic, medium, hard] = await Promise.all([
    stackLoaders.basic(),
    stackLoaders.medium(),
    stackLoaders.hard(),
  ]);
  return { basic, medium, hard };
}

export async function getAllStackCounts() {
  const entries = await Promise.all(
    Object.keys(PREP_LOADERS).map(async (stackId) => {
      const ds = await getPrepStackDatasets(stackId);
      return [
        stackId,
        {
          basic: ds.basic.length,
          medium: ds.medium.length,
          hard: ds.hard.length,
        },
      ];
    })
  );
  return Object.fromEntries(entries);
}
