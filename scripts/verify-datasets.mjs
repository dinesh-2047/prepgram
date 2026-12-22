import path from "path";
import { pathToFileURL } from "url";

const STACKS = [
  "html-css",
  "javascript",
  "reactjs",
  "nodejs",
  "mern",
  "frontend",
  "backend",
];
const TIERS = ["basic", "medium", "hard"];
const ROOT = process.cwd();

async function loadModule(relPath) {
  const full = path.join(ROOT, relPath);
  return import(pathToFileURL(full).href);
}

async function main() {
  let totalPrep = 0;
  let totalMcq = 0;
  const errors = [];

  for (const stack of STACKS) {
    for (const tier of TIERS) {
      const prepPath = `src/data/prep/${stack}-${tier}.js`;
      const mcqPath = `src/server/quiz-data/${stack}-${tier}.js`;

      let prepMod;
      try {
        prepMod = await loadModule(prepPath);
      } catch (err) {
        errors.push(`Failed to load ${prepPath}: ${err.message}`);
        continue;
      }

      const questions = prepMod.QUESTIONS || [];
      totalPrep += questions.length;
      if (questions.length < 100) {
        errors.push(`${prepPath}: expected >= 100 questions, got ${questions.length}`);
      }

      const qIds = new Set();
      const qPrompts = new Set();
      let codeCount = 0;
      for (const q of questions) {
        if (!q.id || !q.question || !q.answer || !q.topic) {
          errors.push(`${prepPath}: missing required fields on item ${q.number || q.id}`);
        }
        if (qIds.has(q.id)) errors.push(`${prepPath}: duplicate id ${q.id}`);
        qIds.add(q.id);
        const normPrompt = (q.question || "").trim().toLowerCase();
        if (qPrompts.has(normPrompt)) {
          errors.push(`${prepPath}: duplicate question prompt "${q.question}"`);
        }
        qPrompts.add(normPrompt);
        if (q.code && q.code.trim()) codeCount++;
      }

      let mcqMod;
      try {
        mcqMod = await loadModule(mcqPath);
      } catch (err) {
        errors.push(`Failed to load ${mcqPath}: ${err.message}`);
        continue;
      }

      const mcqs = mcqMod.MCQS || [];
      totalMcq += mcqs.length;
      if (mcqs.length !== 100) {
        errors.push(`${mcqPath}: expected 100 MCQs, got ${mcqs.length}`);
      }

      const mIds = new Set();
      for (const m of mcqs) {
        if (!m.id || !m.question || !Array.isArray(m.options) || m.options.length !== 4) {
          errors.push(`${mcqPath}: invalid MCQ structure on ${m.id}`);
        }
        if (typeof m.correctIndex !== "number" || m.correctIndex < 0 || m.correctIndex > 3) {
          errors.push(`${mcqPath}: invalid correctIndex on ${m.id}`);
        }
        if (!m.explanation) {
          errors.push(`${mcqPath}: missing explanation on ${m.id}`);
        }
        if (mIds.has(m.id)) errors.push(`${mcqPath}: duplicate id ${m.id}`);
        mIds.add(m.id);
      }

      console.log(
        `OK ${stack}/${tier}: ${questions.length} Q&As (${codeCount} with code), ${mcqs.length} MCQs`
      );
    }
  }

  console.log(`\nTotal Q&As: ${totalPrep} | Total MCQs: ${totalMcq}`);
  if (errors.length > 0) {
    console.error("\nValidation Errors:");
    for (const e of errors.slice(0, 30)) console.error(" - " + e);
    if (errors.length > 30) console.error(` ... and ${errors.length - 30} more`);
    process.exit(1);
  }
  console.log("All dataset checks passed cleanly!");
}

main();
