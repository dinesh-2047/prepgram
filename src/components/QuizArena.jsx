"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import Navbar from "./Navbar";
import CodeBlock from "./CodeBlock";
import { recordQuizAttempt, usePrepProgress } from "@/lib/storage";

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export default function QuizArena({ stack, tier, totalPrepCount }) {
  const { hydrated, getTier } = usePrepProgress();
  const tierProg = getTier(stack.id, tier.id);
  const completedCount = tierProg.completedIds?.length || 0;
  const isUnlocked = completedCount >= totalPrepCount;

  const [phase, setPhase] = useState("briefing");
  const [errorMsg, setErrorMsg] = useState("");
  const [session, setSession] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [flagged, setFlagged] = useState(() => new Set());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState(tier.timeLimitMinutes * 60);

  const [tabSwitches, setTabSwitches] = useState(0);
  const [devToolsTriggers, setDevToolsTriggers] = useState(0);
  const [copyAttempts, setCopyAttempts] = useState(0);
  const [proctorAlert, setProctorAlert] = useState(null);
  const [result, setResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState("all");

  const lastStrikeRef = useRef(0);
  const baselineGapRef = useRef({ w: 0, h: 0 });
  const lastDevtoolsCheckRef = useRef(0);
  const submittedOnceRef = useRef(false);

  const answersRef = useRef(answers);
  const telemetryRef = useRef({ tabSwitches, devToolsTriggers, copyAttempts });

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    telemetryRef.current = { tabSwitches, devToolsTriggers, copyAttempts };
  }, [tabSwitches, devToolsTriggers, copyAttempts]);

  const majorStrikes = tabSwitches + devToolsTriggers;

  const showAlert = useCallback((message) => {
    setProctorAlert({ id: Date.now(), message });
  }, []);

  const submitQuiz = useCallback(
    async ({ autoSubmitted = false, customTelemetry } = {}) => {
      if (submittedOnceRef.current || !session?.sessionToken) return;
      submittedOnceRef.current = true;
      setPhase("submitting");

      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }

      try {
        const tel = customTelemetry || telemetryRef.current;
        const res = await fetch("/api/quiz/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionToken: session.sessionToken,
            answers: answersRef.current,
            telemetry: {
              ...tel,
              autoSubmitted,
            },
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || "Failed to grade quiz.");
        }
        setResult(data.result);
        setPhase("results");

        recordQuizAttempt(stack.id, tier.id, {
          attemptId: data.result.attemptId,
          score: data.result.correctCount,
          total: data.result.totalQuestions,
          percentage: data.result.percentage,
          grade: data.result.grade,
          passed: data.result.passed,
          majorViolations: data.result.violations?.majorViolations || 0,
          autoSubmitted: data.result.autoSubmitted,
          timeSpentSec: data.result.timeSpentSec,
          completedAt: data.result.completedAt,
          certificateHash: data.result.certificateHash,
        });

        if (data.result.passed) {
          try {
            confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } });
          } catch {
            // Ignore
          }
        }
      } catch (err) {
        submittedOnceRef.current = false;
        setErrorMsg(err.message || "Error grading quiz.");
        setPhase("error");
      }
    },
    [session, stack.id, tier.id]
  );

  const startQuiz = async () => {
    setErrorMsg("");
    setPhase("loading");
    submittedOnceRef.current = false;
    setTabSwitches(0);
    setDevToolsTriggers(0);
    setCopyAttempts(0);
    setProctorAlert(null);
    setResult(null);

    try {
      await document.documentElement.requestFullscreen?.().catch(() => {});
    } catch {
      // Optional
    }

    try {
      const res = await fetch("/api/quiz/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stackId: stack.id, tierId: tier.id }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not start quiz session.");
      }

      baselineGapRef.current = {
        w: Math.max(0, window.outerWidth - window.innerWidth),
        h: Math.max(0, window.outerHeight - window.innerHeight),
      };

      setSession(data.session);
      setAnswers(new Array(data.session.questions.length).fill(null));
      setFlagged(new Set());
      setCurrentIdx(0);
      setRemainingSec(
        Math.max(60, Math.round((data.session.expiresAt - Date.now()) / 1000))
      );
      setPhase("active");
    } catch (err) {
      setErrorMsg(err.message || "Failed to start assessment.");
      setPhase("error");
    }
  };

  useEffect(() => {
    if (phase !== "active" || !session) return;
    const interval = setInterval(() => {
      const secs = Math.max(0, Math.round((session.expiresAt - Date.now()) / 1000));
      setRemainingSec(secs);
      if (secs <= 0) {
        clearInterval(interval);
        submitQuiz({ autoSubmitted: true });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, session, submitQuiz]);

  useEffect(() => {
    if (phase !== "active") return;

    const recordFocusStrike = (reason) => {
      const now = Date.now();
      if (now - lastStrikeRef.current < 900) return;
      lastStrikeRef.current = now;

      setTabSwitches((prev) => {
        const next = prev + 1;
        const nextMajor = next + telemetryRef.current.devToolsTriggers;
        if (nextMajor >= 3) {
          showAlert(
            `3/3 Integrity Strikes Reached (${reason}) — Auto-submitting exam!`
          );
          submitQuiz({
            autoSubmitted: true,
            customTelemetry: {
              ...telemetryRef.current,
              tabSwitches: next,
            },
          });
        } else {
          showAlert(
            `Integrity Warning (${nextMajor}/3 Strikes): ${reason}. Stay in the exam window!`
          );
        }
        return next;
      });
    };

    const recordDevToolsStrike = (reason) => {
      const now = Date.now();
      if (now - lastDevtoolsCheckRef.current < 2500) return;
      lastDevtoolsCheckRef.current = now;

      setDevToolsTriggers((prev) => {
        const next = prev + 1;
        const nextMajor = telemetryRef.current.tabSwitches + next;
        if (nextMajor >= 3) {
          showAlert(
            `3/3 Integrity Strikes Reached (${reason}) — Auto-submitting exam!`
          );
          submitQuiz({
            autoSubmitted: true,
            customTelemetry: {
              ...telemetryRef.current,
              devToolsTriggers: next,
            },
          });
        } else {
          showAlert(
            `Security Alert (${nextMajor}/3 Strikes): ${reason} is disabled during the exam.`
          );
        }
        return next;
      });
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        recordFocusStrike("Tab switched away from Prepgram");
      }
    };

    const onWindowBlur = () => {
      recordFocusStrike("Window focus lost");
    };

    const onContextMenu = (e) => {
      e.preventDefault();
      setCopyAttempts((c) => c + 1);
      showAlert("Right-click context menu is disabled during the quiz.");
    };

    const onCopyOrPaste = (e) => {
      e.preventDefault();
      setCopyAttempts((c) => c + 1);
      showAlert("Copy, cut, and paste are disabled during the quiz.");
    };

    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      const isDevToolsShortcut =
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) &&
          e.shiftKey &&
          ["i", "j", "c"].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && ["u", "s", "p"].includes(key)) ||
        (e.metaKey && e.altKey && ["i", "j", "c"].includes(key));

      if (isDevToolsShortcut) {
        e.preventDefault();
        e.stopPropagation();
        recordDevToolsStrike("Developer Tools / Inspect shortcut blocked");
        return;
      }

      if (e.key === "PrintScreen") {
        e.preventDefault();
        setCopyAttempts((c) => c + 1);
        showAlert("Screen capture shortcut blocked during exam.");
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const optIdx = Number(e.key) - 1;
          setAnswers((prev) => {
            const next = [...prev];
            next[currentIdx] = optIdx;
            return next;
          });
        } else if (e.key === "ArrowRight") {
          setCurrentIdx((i) =>
            Math.min((session?.questions?.length || 1) - 1, i + 1)
          );
        } else if (e.key === "ArrowLeft") {
          setCurrentIdx((i) => Math.max(0, i - 1));
        }
      }
    };

    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };

    const devtoolsInterval = setInterval(() => {
      const wGap = Math.max(0, window.outerWidth - window.innerWidth);
      const hGap = Math.max(0, window.outerHeight - window.innerHeight);
      const wJump = wGap - baselineGapRef.current.w;
      const hJump = hGap - baselineGapRef.current.h;
      if (wJump > 180 || hJump > 180) {
        recordDevToolsStrike("Docked Developer Tools / viewport shrink detected");
      }
    }, 2000);

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onCopyOrPaste);
    document.addEventListener("cut", onCopyOrPaste);
    document.addEventListener("paste", onCopyOrPaste);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      clearInterval(devtoolsInterval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("copy", onCopyOrPaste);
      document.removeEventListener("cut", onCopyOrPaste);
      document.removeEventListener("paste", onCopyOrPaste);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [phase, session, currentIdx, showAlert, submitQuiz]);

  const answeredCount = useMemo(
    () => answers.filter((a) => typeof a === "number").length,
    [answers]
  );

  const currentQ = session?.questions?.[currentIdx] || null;

  const filteredBreakdown = useMemo(() => {
    if (!result?.breakdown) return [];
    if (reviewFilter === "incorrect") {
      return result.breakdown.filter((b) => !b.isCorrect);
    }
    if (reviewFilter === "correct") {
      return result.breakdown.filter((b) => b.isCorrect);
    }
    return result.breakdown;
  }, [result, reviewFilter]);

  if (hydrated && !isUnlocked && phase === "briefing") {
    return (
      <div className="min-h-screen bg-studio-grid">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-16">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="font-display mt-4 text-2xl font-bold">
              {stack.shortName} ({tier.label}) Quiz Locked
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Complete all {totalPrepCount} interview preparation Q&amp;As in{" "}
              <strong className="text-[var(--text-primary)]">
                {stack.name} — {tier.label}
              </strong>{" "}
              to unlock this 100-question proctored MCQ exam.
            </p>
            <p className="mt-3 font-mono text-sm font-bold text-[var(--accent)]">
              PROGRESS: {completedCount} / {totalPrepCount} MASTERED
            </p>
            <Link
              href={`/stack/${stack.id}?tier=${tier.id}`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 font-mono text-xs font-bold text-[var(--accent-ink)] transition hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              RETURN TO PREP WORKSPACE
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-studio-grid">
      <Navbar quizLocked={phase === "active"} />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {phase === "briefing" && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-10"
          >
            <Link
              href={`/stack/${stack.id}?tier=${tier.id}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK TO {stack.shortName.toUpperCase()}
            </Link>

            <div className="mt-5 flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  PROCTORED ASSESSMENT
                </span>
                <h1 className="font-display text-2xl font-bold sm:text-3xl">
                  {stack.name} — {tier.label} Quiz
                </h1>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  QUESTIONS
                </p>
                <p className="font-display mt-1 text-xl font-bold">100 MCQs</p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  From {totalPrepCount} Q&As
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  TIME LIMIT
                </p>
                <p className="font-display mt-1 text-xl font-bold">
                  {tier.timeLimitMinutes} Min
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  Auto-submits at 00:00
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  PASSING MARK
                </p>
                <p className="font-display mt-1 text-xl font-bold text-emerald-500">
                  {tier.passingPercent}%+
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  HMAC-signed grading
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-rose-500/35 bg-rose-500/[0.06] p-5">
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-400">
                <ShieldAlert className="h-4 w-4" />
                Anti-Cheat Protocol
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <li>
                  • <strong className="text-[var(--text-primary)]">Zero Client Answer Keys:</strong>{" "}
                  Answers stay strictly on the server; questions &amp; options are
                  cryptographically shuffled per attempt.
                </li>
                <li>
                  • <strong className="text-[var(--text-primary)]">Focus &amp; Tab Lock:</strong>{" "}
                  Switching tabs or losing focus adds an integrity strike (-5%).{" "}
                  <strong className="text-rose-400">3 strikes auto-submit</strong> and
                  disqualify the attempt.
                </li>
                <li>
                  • <strong className="text-[var(--text-primary)]">DevTools &amp; Copy Shield:</strong>{" "}
                  Context menu, copy/paste, text selection, and{" "}
                  <code className="font-mono">F12</code> /{" "}
                  <code className="font-mono">Ctrl+Shift+I</code> are blocked.
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-4 font-mono text-sm font-bold text-[var(--accent-ink)] transition hover:brightness-110 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              START PROCTORED 100-MCQ QUIZ
            </button>
          </motion.div>
        )}

        {(phase === "loading" || phase === "submitting") && (
          <div className="mx-auto max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[var(--accent)] border-t-transparent" />
            <p className="font-display mt-4 text-base font-bold">
              {phase === "loading"
                ? "Shuffling 100-MCQ Session..."
                : "Verifying Signature & Grading..."}
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
              Zero answer keys transmitted to browser.
            </p>
          </div>
        )}

        {phase === "error" && (
          <div className="mx-auto max-w-lg rounded-2xl border border-rose-500/40 bg-[var(--bg-card)] p-8 text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-rose-400" />
            <h2 className="font-display mt-3 text-xl font-bold">
              Assessment Error
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setPhase("briefing")}
              className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2.5 font-mono text-xs font-bold cursor-pointer"
            >
              RETURN TO BRIEFING
            </button>
          </div>
        )}

        {phase === "active" && session && currentQ && (
          <div className="select-none space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent)]">
                  {stack.shortName.toUpperCase()} • {tier.label.toUpperCase()}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums">
                  {answeredCount} / {session.totalQuestions} ANSWERED
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${
                    majorStrikes === 0
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-400"
                      : "border-rose-500/45 bg-rose-500/15 text-rose-400"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  STRIKES: {majorStrikes}/3
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 font-mono text-sm font-bold tabular-nums ${
                    remainingSec < 180
                      ? "border-rose-500/50 bg-rose-500/15 text-rose-400 animate-pulse"
                      : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                  }`}
                >
                  <Clock className="h-4 w-4 text-[var(--accent)]" />
                  {formatDuration(remainingSec)}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      answeredCount < session.totalQuestions &&
                      !window.confirm(
                        `You have answered ${answeredCount} of ${session.totalQuestions} questions. Submit exam now?`
                      )
                    ) {
                      return;
                    }
                    submitQuiz({ autoSubmitted: false });
                  }}
                  className="rounded-xl bg-emerald-500 px-4 py-2 font-mono text-xs font-bold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
                >
                  SUBMIT QUIZ
                </button>
              </div>
            </div>

            <AnimatePresence>
              {proctorAlert && (
                <motion.div
                  key={proctorAlert.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/50 bg-rose-500/15 px-4 py-3 font-mono text-xs font-bold text-rose-300"
                >
                  <span className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                    {proctorAlert.message}
                  </span>
                  <button
                    type="button"
                    onClick={() => setProctorAlert(null)}
                    className="rounded bg-black/25 px-2 py-0.5 text-[11px] cursor-pointer"
                  >
                    DISMISS
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQ.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.16 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent)]">
                          MCQ #{currentIdx + 1} / {session.totalQuestions}
                        </span>
                        <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                          {currentQ.topic}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFlagged((prev) => {
                            const next = new Set(prev);
                            if (next.has(currentIdx)) next.delete(currentIdx);
                            else next.add(currentIdx);
                            return next;
                          });
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                          flagged.has(currentIdx)
                            ? "border-amber-500/50 bg-amber-500/15 text-amber-400"
                            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        {flagged.has(currentIdx) ? "FLAGGED" : "FLAG"}
                      </button>
                    </div>

                    <h2 className="font-display mt-5 text-lg font-bold leading-snug sm:text-xl">
                      {currentQ.question}
                    </h2>

                    {currentQ.code && (
                      <div className="mt-4">
                        <CodeBlock
                          code={currentQ.code}
                          language={currentQ.language || "javascript"}
                          allowCopy={false}
                          compact
                        />
                      </div>
                    )}

                    <div className="mt-6 space-y-2.5">
                      {currentQ.options.map((opt, oIdx) => {
                        const selected = answers[currentIdx] === oIdx;
                        const letter = ["A", "B", "C", "D"][oIdx];
                        return (
                          <motion.button
                            whileTap={{ scale: 0.99 }}
                            key={oIdx}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => {
                                const next = [...prev];
                                next[currentIdx] = oIdx;
                                return next;
                              });
                            }}
                            className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm transition cursor-pointer ${
                              selected
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent)]/40"
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                                selected
                                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                                  : "bg-[var(--border-subtle)] text-[var(--text-secondary)]"
                              }`}
                            >
                              {letter}
                            </span>
                            <span className="pt-0.5 leading-relaxed">{opt}</span>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
                      <button
                        type="button"
                        disabled={currentIdx === 0}
                        onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono text-xs font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        PREV
                      </button>

                      <span className="hidden font-mono text-[11px] text-[var(--text-secondary)] sm:inline">
                        [1-4] Select • [←/→] Move
                      </span>

                      <button
                        type="button"
                        disabled={currentIdx >= session.questions.length - 1}
                        onClick={() =>
                          setCurrentIdx((i) =>
                            Math.min(session.questions.length - 1, i + 1)
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-bold text-[var(--accent-ink)] transition hover:brightness-110 disabled:opacity-40 cursor-pointer"
                      >
                        NEXT
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <aside className="lg:col-span-4">
                <div className="sticky top-20 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider">
                      EXAM MATRIX (100)
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {answeredCount}/100
                    </span>
                  </div>

                  <div className="mt-3 grid max-h-[380px] grid-cols-10 gap-1 overflow-y-auto pr-1">
                    {session.questions.map((q, idx) => {
                      const isCurr = idx === currentIdx;
                      const isAns = typeof answers[idx] === "number";
                      const isFlag = flagged.has(idx);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setCurrentIdx(idx)}
                          className={`flex h-7 items-center justify-center rounded font-mono text-[11px] font-bold transition cursor-pointer ${
                            isCurr
                              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                              : isFlag
                              ? "border border-amber-500/50 bg-amber-500/20 text-amber-400"
                              : isAns
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border hover:border-zinc-500"
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}

        {phase === "results" && result && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-bold">
                    {result.passed ? (
                      <>
                        <Trophy className="h-4 w-4 text-emerald-500" />
                        <span className="text-emerald-500">
                          PASSED • HMAC VERIFIED
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-4 w-4 text-rose-400" />
                        <span className="text-rose-400">
                          {result.violations?.majorViolations >= 3
                            ? "DISQUALIFIED (3 STRIKES)"
                            : "NEEDS REVIEW"}
                        </span>
                      </>
                    )}
                  </div>

                  <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
                    {result.percentage}%{" "}
                    <span className="text-lg font-semibold text-[var(--text-secondary)]">
                      (Grade {result.grade})
                    </span>
                  </h1>

                  <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
                    RAW: {result.correctCount}/{result.totalQuestions} • TIME:{" "}
                    {formatDuration(result.timeSpentSec)} • CERT: #
                    {result.certificateHash}
                  </p>

                  {result.integrityPenalty > 0 && (
                    <p className="mt-2 font-mono text-xs font-bold text-rose-400">
                      PENALTY: -{result.integrityPenalty}% (
                      {result.violations.tabSwitches} tab switches,{" "}
                      {result.violations.devToolsTriggers} DevTools triggers)
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setPhase("briefing")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-3 font-mono text-xs font-bold hover:border-zinc-500 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    RETAKE QUIZ
                  </button>
                  <Link
                    href={`/stack/${stack.id}?tier=${tier.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 font-mono text-xs font-bold text-[var(--accent-ink)]"
                  >
                    <Award className="h-4 w-4" />
                    BACK TO {stack.shortName.toUpperCase()}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  TOPIC ACCURACY
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {Object.entries(result.topicStats || {}).map(([topic, stat]) => {
                    const pct = Math.round((stat.correct / stat.total) * 100);
                    return (
                      <div
                        key={topic}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
                      >
                        <div className="flex items-center justify-between font-mono text-xs font-bold">
                          <span>{topic}</span>
                          <span
                            className={
                              pct >= 70 ? "text-emerald-500" : "text-amber-400"
                            }
                          >
                            {stat.correct}/{stat.total} ({pct}%)
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-500/20">
                          <div
                            className={`h-full rounded-full ${
                              pct >= 70 ? "bg-emerald-500" : "bg-amber-400"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold">
                  100-Question Answer Review
                </h2>
                <div className="flex gap-1.5 font-mono text-xs font-bold">
                  {[
                    { id: "all", label: `ALL (${result.breakdown.length})` },
                    {
                      id: "incorrect",
                      label: `WRONG (${
                        result.breakdown.filter((b) => !b.isCorrect).length
                      })`,
                    },
                    {
                      id: "correct",
                      label: `RIGHT (${
                        result.breakdown.filter((b) => b.isCorrect).length
                      })`,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setReviewFilter(tab.id)}
                      className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                        reviewFilter === tab.id
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {filteredBreakdown.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-5 ${
                      item.isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                        : "border-rose-500/30 bg-rose-500/[0.04]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="font-bold text-[var(--text-secondary)]">
                          #{item.index + 1}
                        </span>
                        <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-semibold">
                          {item.topic}
                        </span>
                      </div>
                      {item.isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-500">
                          <CheckCircle2 className="h-4 w-4" /> CORRECT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-rose-400">
                          <XCircle className="h-4 w-4" /> INCORRECT
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm font-bold leading-relaxed">
                      {item.question}
                    </p>

                    {item.code && (
                      <div className="mt-3">
                        <CodeBlock
                          code={item.code}
                          language={item.language || "javascript"}
                          compact
                        />
                      </div>
                    )}

                    <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                        <span className="text-[var(--text-secondary)]">
                          Your Answer:{" "}
                        </span>
                        <strong
                          className={
                            item.isCorrect ? "text-emerald-400" : "text-rose-400"
                          }
                        >
                          {item.selectedOption || "Not answered"}
                        </strong>
                      </div>
                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                        <span className="text-[var(--text-secondary)]">
                          Correct Answer:{" "}
                        </span>
                        <strong className="text-emerald-400">
                          {item.correctOption}
                        </strong>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        Explanation:{" "}
                      </strong>
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
