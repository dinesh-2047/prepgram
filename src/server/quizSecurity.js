import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";

const KEY_FILE = path.join(os.tmpdir(), "prepgram-hmac-v1.key");
const SUBMITTED_ATTEMPTS =
  globalThis.__prepgramSubmittedAttempts || new Map();
globalThis.__prepgramSubmittedAttempts = SUBMITTED_ATTEMPTS;

function getSigningSecret() {
  if (process.env.PREPGRAM_SECRET) {
    return process.env.PREPGRAM_SECRET;
  }
  if (globalThis.__prepgramSecret) {
    return globalThis.__prepgramSecret;
  }
  try {
    if (fs.existsSync(KEY_FILE)) {
      const existing = fs.readFileSync(KEY_FILE, "utf8").trim();
      if (existing.length >= 32) {
        globalThis.__prepgramSecret = existing;
        return existing;
      }
    }
    const generated = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(KEY_FILE, generated, { mode: 0o600 });
    globalThis.__prepgramSecret = generated;
    return generated;
  } catch {
    const fallback = crypto
      .createHash("sha256")
      .update(`prepgram-local-secret-${os.hostname()}-${process.cwd()}`)
      .digest("hex");
    globalThis.__prepgramSecret = fallback;
    return fallback;
  }
}

function signPayload(encodedPayload) {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(encodedPayload)
    .digest("base64url");
}

function verifyToken(token) {
  if (typeof token !== "string" || !token.includes(".")) {
    return null;
  }
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;

  const expected = signPayload(encoded);
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const json = Buffer.from(encoded, "base64url").toString("utf8");
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function cryptoShuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function cleanupOldAttempts() {
  const now = Date.now();
  const maxAge = 24 * 60 * 60 * 1000;
  for (const [attemptId, ts] of SUBMITTED_ATTEMPTS.entries()) {
    if (now - ts > maxAge) {
      SUBMITTED_ATTEMPTS.delete(attemptId);
    }
  }
}

export function createQuizSession({ stackId, tierId, mcqs, timeLimitMinutes }) {
  const attemptId = crypto.randomUUID();
  const startedAt = Date.now();
  const expiresAt = startedAt + timeLimitMinutes * 60 * 1000;

  const shuffledMcqs = cryptoShuffle(mcqs).slice(0, 100);
  const sessionItems = [];
  const clientQuestions = [];

  shuffledMcqs.forEach((mcq, idx) => {
    const perm = cryptoShuffle([0, 1, 2, 3]);
    sessionItems.push([mcq.id, perm]);

    clientQuestions.push({
      index: idx,
      id: mcq.id,
      topic: mcq.topic,
      question: mcq.question,
      code: mcq.code || "",
      language: mcq.language || "",
      options: perm.map((origIdx) => mcq.options[origIdx]),
    });
  });

  const payload = {
    v: 1,
    attemptId,
    stackId,
    tierId,
    startedAt,
    expiresAt,
    items: sessionItems,
  };

  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(encoded);

  return {
    attemptId,
    startedAt,
    expiresAt,
    timeLimitMinutes,
    totalQuestions: clientQuestions.length,
    sessionToken: `${encoded}.${signature}`,
    questions: clientQuestions,
  };
}

function computeGrade(percentage, majorViolations) {
  if (majorViolations >= 3) return "Disqualified";
  if (percentage >= 92) return "S";
  if (percentage >= 85) return "A+";
  if (percentage >= 75) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 50) return "C";
  return "Needs Review";
}

export function verifyAndGradeQuiz({
  token,
  answers,
  telemetry = {},
  mcqs,
  passingPercent = 70,
}) {
  const session = verifyToken(token);
  if (!session) {
    return { ok: false, status: 403, error: "Invalid or tampered quiz session token." };
  }

  cleanupOldAttempts();
  if (SUBMITTED_ATTEMPTS.has(session.attemptId)) {
    return {
      ok: false,
      status: 409,
      error: "This quiz attempt has already been submitted and locked.",
    };
  }

  const now = Date.now();
  const graceMs = 20 * 1000;
  const timedOut = now > session.expiresAt + graceMs;
  const elapsedSec = Math.max(
    1,
    Math.min(
      Math.round((now - session.startedAt) / 1000),
      Math.round((session.expiresAt - session.startedAt) / 1000)
    )
  );

  const mcqMap = new Map(mcqs.map((m) => [m.id, m]));
  const answerArray = Array.isArray(answers) ? answers : [];

  let correctCount = 0;
  let answeredCount = 0;
  const breakdown = [];
  const topicStats = {};

  session.items.forEach(([mcqId, perm], idx) => {
    const mcq = mcqMap.get(mcqId);
    if (!mcq) return;

    const selectedShuffledIdx = answerArray[idx];
    const hasAnswer =
      typeof selectedShuffledIdx === "number" &&
      selectedShuffledIdx >= 0 &&
      selectedShuffledIdx < 4;

    if (hasAnswer) answeredCount++;

    const selectedOriginalIdx = hasAnswer ? perm[selectedShuffledIdx] : -1;
    const isCorrect = selectedOriginalIdx === mcq.correctIndex;
    if (isCorrect) correctCount++;

    if (!topicStats[mcq.topic]) {
      topicStats[mcq.topic] = { total: 0, correct: 0 };
    }
    topicStats[mcq.topic].total += 1;
    if (isCorrect) topicStats[mcq.topic].correct += 1;

    breakdown.push({
      index: idx,
      id: mcq.id,
      refQuestionId: mcq.refQuestionId,
      topic: mcq.topic,
      question: mcq.question,
      code: mcq.code || "",
      language: mcq.language || "",
      selectedOption: hasAnswer ? mcq.options[selectedOriginalIdx] : null,
      correctOption: mcq.options[mcq.correctIndex],
      isCorrect,
      explanation: mcq.explanation,
    });
  });

  SUBMITTED_ATTEMPTS.set(session.attemptId, now);

  const tabSwitches = Number(telemetry.tabSwitches || 0);
  const devToolsTriggers = Number(telemetry.devToolsTriggers || 0);
  const copyAttempts = Number(telemetry.copyAttempts || 0);
  const majorViolations = tabSwitches + devToolsTriggers;
  const autoSubmitted = Boolean(telemetry.autoSubmitted) || majorViolations >= 3;

  const total = session.items.length || 100;
  const rawPercentage = Math.round((correctCount / total) * 100);
  // 5% integrity deduction per major violation up to 2; 3+ invalidates pass
  const integrityPenalty =
    majorViolations >= 3 ? rawPercentage : majorViolations * 5;
  const finalPercentage = Math.max(0, rawPercentage - integrityPenalty);
  const grade = computeGrade(finalPercentage, majorViolations);
  const passed = finalPercentage >= passingPercent && majorViolations < 3;

  const certificateSeed = JSON.stringify({
    attemptId: session.attemptId,
    stackId: session.stackId,
    tierId: session.tierId,
    finalPercentage,
    passed,
    completedAt: now,
  });
  const certificateHash = signPayload(
    Buffer.from(certificateSeed).toString("base64url")
  ).slice(0, 16);

  return {
    ok: true,
    result: {
      attemptId: session.attemptId,
      stackId: session.stackId,
      tierId: session.tierId,
      correctCount,
      answeredCount,
      totalQuestions: total,
      rawPercentage,
      integrityPenalty,
      percentage: finalPercentage,
      grade,
      passed,
      timedOut,
      autoSubmitted,
      timeSpentSec: elapsedSec,
      completedAt: now,
      violations: {
        tabSwitches,
        devToolsTriggers,
        copyAttempts,
        majorViolations,
      },
      certificateHash,
      topicStats,
      breakdown,
    },
  };
}

