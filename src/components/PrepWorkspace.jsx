"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Keyboard,
  Lightbulb,
  Lock,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import Navbar from "./Navbar";
import CodeBlock from "./CodeBlock";
import ProgressRing from "./ProgressRing";
import { TIERS } from "@/data/stacks";
import {
  resetTierProgress,
  setLastQuestionIndex,
  toggleQuestionBookmarked,
  toggleQuestionCompleted,
  usePrepProgress,
} from "@/lib/storage";

export default function PrepWorkspace({ stack, datasets }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTier = searchParams.get("tier") || "basic";
  const { hydrated, getTier } = usePrepProgress();

  const [activeTier, setActiveTier] = useState(
    TIERS.some((t) => t.id === initialTier) ? initialTier : "basic"
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [autoReveal, setAutoReveal] = useState(false);
  const [filterMode, setFilterMode] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showUnlockBanner, setShowUnlockBanner] = useState(false);

  const questions = useMemo(
    () => datasets?.[activeTier] || [],
    [datasets, activeTier]
  );

  const tierMeta = TIERS.find((t) => t.id === activeTier) || TIERS[0];
  const tierProgress = getTier(stack.id, activeTier);
  const completedSet = useMemo(
    () => new Set(tierProgress.completedIds || []),
    [tierProgress.completedIds]
  );
  const bookmarkedSet = useMemo(
    () => new Set(tierProgress.bookmarkedIds || []),
    [tierProgress.bookmarkedIds]
  );

  const completedCount = completedSet.size;
  const totalCount = questions.length;
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isQuizUnlocked = totalCount > 0 && completedCount >= totalCount;

  useEffect(() => {
    if (!hydrated) return;
    const savedIdx = tierProgress.lastIndex || 0;
    const clamped = Math.max(0, Math.min(questions.length - 1, savedIdx));
    setCurrentIndex(clamped);
    setAnswerRevealed(autoReveal);
  }, [activeTier, hydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return questions
      .map((item, originalIdx) => ({ item, originalIdx }))
      .filter(({ item }) => {
        if (filterMode === "remaining" && completedSet.has(item.id)) return false;
        if (filterMode === "completed" && !completedSet.has(item.id)) return false;
        if (filterMode === "bookmarked" && !bookmarkedSet.has(item.id)) return false;
        if (qLower) {
          const hay = `${item.question} ${item.topic} ${item.answer}`.toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });
  }, [questions, filterMode, searchQuery, completedSet, bookmarkedSet]);

  const currentQuestion = questions[currentIndex] || questions[0];

  const goToIndex = (idx) => {
    if (idx < 0 || idx >= questions.length) return;
    setDirection(idx >= currentIndex ? 1 : -1);
    setCurrentIndex(idx);
    setLastQuestionIndex(stack.id, activeTier, idx);
    setAnswerRevealed(autoReveal);
  };

  const handleToggleMastered = (advance = false) => {
    if (!currentQuestion) return;
    const wasDone = completedSet.has(currentQuestion.id);
    const nextValue = advance ? true : !wasDone;
    toggleQuestionCompleted(stack.id, activeTier, currentQuestion.id, nextValue);

    const newCompletedCount = nextValue
      ? wasDone
        ? completedCount
        : completedCount + 1
      : Math.max(0, completedCount - 1);

    if (nextValue && newCompletedCount === totalCount) {
      setShowUnlockBanner(true);
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
      } catch {
        // Ignore confetti error
      }
    }

    if (advance) {
      if (currentIndex < questions.length - 1) {
        goToIndex(currentIndex + 1);
      } else {
        const nextUnfinished = questions.findIndex(
          (q, idx) => idx !== currentIndex && !completedSet.has(q.id)
        );
        if (nextUnfinished !== -1) {
          goToIndex(nextUnfinished);
        }
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA" ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToIndex(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToIndex(currentIndex - 1);
      } else if (e.key === " ") {
        e.preventDefault();
        setAnswerRevealed((prev) => !prev);
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        handleToggleMastered(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleResetTier = () => {
    if (
      window.confirm(
        `Reset your local ${stack.shortName} (${tierMeta.label}) Q&A progress and quiz history?`
      )
    ) {
      resetTierProgress(stack.id, activeTier);
      setCurrentIndex(0);
      setShowUnlockBanner(false);
    }
  };

  return (
    <div className="min-h-screen bg-drafting-grid">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {/* Stack Header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[#FF4D1A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              ALL TECH STACKS
            </Link>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {stack.name}
              </h1>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-xs font-bold">
                {questions.length} {tierMeta.label.toUpperCase()} Q&As
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {tierMeta.description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <ProgressRing
              percentage={percent}
              size={60}
              strokeWidth={5}
              color={stack.accentHex || "#FF4D1A"}
            />
            <div>
              <p className="font-mono text-sm font-bold tabular-nums">
                {completedCount} / {totalCount} MASTERED
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {isQuizUnlocked
                  ? "100-MCQ Assessment Unlocked"
                  : `${Math.max(0, totalCount - completedCount)} left to unlock quiz`}
              </p>
              {typeof tierProgress.bestScore === "number" && (
                <p className="mt-0.5 font-mono text-xs font-bold text-emerald-500">
                  BEST QUIZ: {tierProgress.bestScore}%
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Tier Tabs & Actions */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 sm:inline-flex">
            {TIERS.map((tier) => {
              const tProg = getTier(stack.id, tier.id);
              const tTotal = datasets?.[tier.id]?.length || tier.targetPrepCount;
              const tDone = tProg.completedIds?.length || 0;
              const isActive = activeTier === tier.id;

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => {
                    setActiveTier(tier.id);
                    setShowUnlockBanner(false);
                  }}
                  className={`relative flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="prep-tier-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#FF4D1A]"
                    />
                  )}
                  <span className="relative z-10">{tier.label.toUpperCase()}</span>
                  <span className="relative z-10 rounded bg-black/20 px-1.5 py-0.5 text-[10px]">
                    {tDone}/{tTotal}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !autoReveal;
                setAutoReveal(next);
                if (next) setAnswerRevealed(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition cursor-pointer ${
                autoReveal
                  ? "border-[#FF4D1A] bg-[var(--accent-soft)] text-[#FF4D1A]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
              }`}
            >
              {autoReveal ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              AUTO-REVEAL
            </button>

            <button
              type="button"
              onClick={handleResetTier}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs font-semibold text-[var(--text-secondary)] transition hover:border-rose-500/60 hover:text-rose-400 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              RESET
            </button>

            {isQuizUnlocked ? (
              <button
                type="button"
                onClick={() => router.push(`/quiz/${stack.id}/${activeTier}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 font-mono text-xs font-bold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
              >
                <Unlock className="h-3.5 w-3.5" />
                START 100-MCQ QUIZ
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <div
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-secondary)]"
                title="Complete all preparation questions in this tier to unlock the 100-question MCQ quiz"
              >
                <Lock className="h-3.5 w-3.5 text-[#FF4D1A]" />
                QUIZ LOCKED ({completedCount}/{totalCount})
              </div>
            )}
          </div>
        </div>

        {/* Unlock Banner */}
        <AnimatePresence>
          {(showUnlockBanner || isQuizUnlocked) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-emerald-400">
                    {stack.shortName} ({tierMeta.label}) Prep Complete
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    All {totalCount} interview Q&amp;As mastered. Your proctored
                    100-question MCQ exam is unlocked.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => router.push(`/quiz/${stack.id}/${activeTier}`)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 font-mono text-xs font-bold text-zinc-950 transition hover:bg-emerald-400 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                LAUNCH 100-MCQ EXAM
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Study Focus Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8" style={{ perspective: 1200 }}>
            {currentQuestion && (
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={currentQuestion.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 24, rotateY: direction * 2 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: direction * -24, rotateY: direction * -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#FF4D1A]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#FF4D1A]">
                        Q{String(currentQuestion.number).padStart(3, "0")} /{" "}
                        {totalCount}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                        {currentQuestion.topic}
                      </span>
                      {completedSet.has(currentQuestion.id) && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-500">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          MASTERED
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        toggleQuestionBookmarked(
                          stack.id,
                          activeTier,
                          currentQuestion.id
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        bookmarkedSet.has(currentQuestion.id)
                          ? "border-amber-500/50 bg-amber-500/15 text-amber-400"
                          : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-amber-400"
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      {bookmarkedSet.has(currentQuestion.id) ? "SAVED" : "SAVE"}
                    </button>
                  </div>

                  <h2 className="font-display mt-5 text-xl font-bold leading-snug sm:text-2xl">
                    {currentQuestion.question}
                  </h2>

                  {!answerRevealed ? (
                    <div className="mt-6 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-7 text-center">
                      <p className="text-sm text-[var(--text-secondary)]">
                        Formulate your interview answer first, then reveal the
                        explanation and code example.
                      </p>
                      <button
                        type="button"
                        onClick={() => setAnswerRevealed(true)}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FF4D1A] px-5 py-2.5 font-mono text-xs font-bold text-white transition hover:brightness-110 cursor-pointer"
                      >
                        <Sparkles className="h-4 w-4" />
                        REVEAL ANSWER &amp; CODE
                      </button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-6 space-y-5"
                    >
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF4D1A]">
                            INTERVIEW ANSWER
                          </span>
                          {!autoReveal && (
                            <button
                              type="button"
                              onClick={() => setAnswerRevealed(false)}
                              className="font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                            >
                              HIDE
                            </button>
                          )}
                        </div>
                        <p className="whitespace-pre-line text-sm leading-7 text-[var(--text-primary)] sm:text-[15px]">
                          {currentQuestion.answer}
                        </p>
                      </div>

                      {currentQuestion.code && (
                        <CodeBlock
                          code={currentQuestion.code}
                          language={currentQuestion.language || "javascript"}
                        />
                      )}

                      {currentQuestion.keyTakeaway && (
                        <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.08] p-4">
                          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                              KEY TAKEAWAY
                            </p>
                            <p className="mt-1 text-sm leading-relaxed">
                              {currentQuestion.keyTakeaway}
                            </p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Navigation Controls */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={currentIndex === 0}
                        onClick={() => goToIndex(currentIndex - 1)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs font-semibold transition hover:border-zinc-500 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        PREV
                      </button>
                      <button
                        type="button"
                        disabled={currentIndex >= questions.length - 1}
                        onClick={() => goToIndex(currentIndex + 1)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs font-semibold transition hover:border-zinc-500 disabled:opacity-40 cursor-pointer"
                      >
                        SKIP
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleMastered(false)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 font-mono text-xs font-semibold transition cursor-pointer ${
                          completedSet.has(currentQuestion.id)
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {completedSet.has(currentQuestion.id)
                          ? "MASTERED"
                          : "MARK DONE"}
                      </button>

                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => handleToggleMastered(true)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs font-bold text-[var(--bg-primary)] transition hover:bg-[#FF4D1A] hover:text-white cursor-pointer"
                      >
                        <span>
                          {currentIndex >= questions.length - 1
                            ? "COMPLETE"
                            : "MASTER & NEXT"}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>

                  <div className="mt-4 hidden items-center gap-4 font-mono text-[11px] text-[var(--text-secondary)] sm:flex">
                    <span className="inline-flex items-center gap-1">
                      <Keyboard className="h-3.5 w-3.5" /> KEYS:
                    </span>
                    <span>[Space] Reveal</span>
                    <span>[M] Master & Next</span>
                    <span>[←/→] Navigate</span>
                  </div>
                </motion.article>
              </AnimatePresence>
            )}
          </div>

          {/* Question Navigator */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider">
                  QUESTION INDEX
                </h3>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {filteredQuestions.length} shown
                </span>
              </div>

              <div className="relative mt-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by topic or keyword..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-2 pl-9 pr-3 text-xs outline-none transition focus:border-[#FF4D1A]"
                />
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1 font-mono text-[11px] font-semibold">
                {[
                  { id: "all", label: "ALL" },
                  { id: "remaining", label: "TODO" },
                  { id: "completed", label: "DONE" },
                  { id: "bookmarked", label: "SAVED" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterMode(f.id)}
                    className={`rounded-md py-1.5 transition cursor-pointer ${
                      filterMode === f.id
                        ? "bg-[#FF4D1A] text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid max-h-[340px] grid-cols-7 gap-1.5 overflow-y-auto pr-1">
                {filteredQuestions.map(({ item, originalIdx }) => {
                  const isCurrent = originalIdx === currentIndex;
                  const isDone = completedSet.has(item.id);
                  const isSaved = bookmarkedSet.has(item.id);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToIndex(originalIdx)}
                      title={`${item.topic}: ${item.question}`}
                      className={`relative flex h-9 items-center justify-center rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#FF4D1A] text-white ring-2 ring-[#FF4D1A]/40"
                          : isDone
                          ? "border border-emerald-500/35 bg-emerald-500/15 text-emerald-400"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-zinc-500"
                      }`}
                    >
                      {item.number}
                      {isSaved && (
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span>QUIZ UNLOCK</span>
                  <span className="text-[#FF4D1A]">{percent}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-500/20">
                  <div
                    className="h-full rounded-full bg-[#FF4D1A] transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {isQuizUnlocked
                    ? "All questions mastered! Your 100-MCQ proctored exam is ready."
                    : `Complete all ${totalCount} ${tierMeta.label} Q&As to unlock the 100-question proctored MCQ exam.`}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
