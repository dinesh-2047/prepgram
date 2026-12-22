const QUIZ_LOADERS = {
  "html-css": {
    basic: () => import("./html-css-basic").then((m) => m.MCQS),
    medium: () => import("./html-css-medium").then((m) => m.MCQS),
    hard: () => import("./html-css-hard").then((m) => m.MCQS),
  },
  javascript: {
    basic: () => import("./javascript-basic").then((m) => m.MCQS),
    medium: () => import("./javascript-medium").then((m) => m.MCQS),
    hard: () => import("./javascript-hard").then((m) => m.MCQS),
  },
  reactjs: {
    basic: () => import("./reactjs-basic").then((m) => m.MCQS),
    medium: () => import("./reactjs-medium").then((m) => m.MCQS),
    hard: () => import("./reactjs-hard").then((m) => m.MCQS),
  },
  nodejs: {
    basic: () => import("./nodejs-basic").then((m) => m.MCQS),
    medium: () => import("./nodejs-medium").then((m) => m.MCQS),
    hard: () => import("./nodejs-hard").then((m) => m.MCQS),
  },
  mern: {
    basic: () => import("./mern-basic").then((m) => m.MCQS),
    medium: () => import("./mern-medium").then((m) => m.MCQS),
    hard: () => import("./mern-hard").then((m) => m.MCQS),
  },
  frontend: {
    basic: () => import("./frontend-basic").then((m) => m.MCQS),
    medium: () => import("./frontend-medium").then((m) => m.MCQS),
    hard: () => import("./frontend-hard").then((m) => m.MCQS),
  },
  backend: {
    basic: () => import("./backend-basic").then((m) => m.MCQS),
    medium: () => import("./backend-medium").then((m) => m.MCQS),
    hard: () => import("./backend-hard").then((m) => m.MCQS),
  },
};

export async function getServerMcqs(stackId, tierId) {
  const loader = QUIZ_LOADERS?.[stackId]?.[tierId];
  if (!loader) return null;
  return loader();
}
