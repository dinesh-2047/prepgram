"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Atom,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  Terminal,
} from "lucide-react";
import Navbar from "./Navbar";
import HeroCanvas from "./HeroCanvas";
import TiltCard from "./TiltCard";
import ProgressRing from "./ProgressRing";
import { STACKS, STACK_CATEGORIES, TIERS } from "@/data/stacks";
import { usePrepProgress } from "@/lib/storage";

const STACK_ICONS = {
  "html-css": Layers,
  javascript: Code2,
  reactjs: Atom,
  nodejs: Server,
  mern: Cpu,
  frontend: Globe,
  backend: Database,
};

const ROTATING_WORDS = [
  "JAVASCRIPT",
  "REACT.JS",
  "NODE.JS",
  "MERN STACK",
  "FRONTEND",
  "BACKEND",
  "HTML & CSS",
];

export default function StackHome({ stackCounts }) {
  const { hydrated, getTier } = usePrepProgress();
  const [category, setCategory] = useState("all");
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const visibleStacks =
    category === "all"
      ? STACKS
      : STACKS.filter((s) => s.category === category);

  const totalPrepTarget = STACKS.reduce((sum, s) => {
    const c = stackCounts?.[s.id];
    return sum + (c ? (c.basic || 0) + (c.medium || 0) + (c.hard || 0) : 315);
  }, 0);

  const totalMastered = STACKS.reduce(
    (sum, s) =>
      sum +
      TIERS.reduce(
        (tSum, t) => tSum + (getTier(s.id, t.id).completedIds?.length || 0),
        0
      ),
    0
  );

  const overallPercent =
    totalPrepTarget > 0 ? Math.round((totalMastered / totalPrepTarget) * 100) : 0;

  return (
    <div className="min-h-screen bg-studio-grid">
      <Navbar />

      {/* Centered Kinetic Editorial Hero Stage */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <HeroCanvas />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          {/* Hairline Coordinate Rule */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex w-full max-w-md items-center gap-4 font-mono text-[11px] font-semibold tracking-[0.2em] text-[var(--text-secondary)]"
          >
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span>07 STACKS · {totalPrepTarget.toLocaleString()} Q&amp;AS</span>
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          </motion.div>

          {/* Sculptural Centered Kinetic Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-display mt-7 text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[5.25rem]"
          >
            <span className="block">CRACK EVERY</span>
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-3">
              <span className="font-mono text-[var(--text-secondary)] font-normal">
                {"{"}
              </span>
              <span className="relative inline-flex h-[1.08em] min-w-[6ch] items-center justify-center overflow-hidden px-1 text-[var(--accent)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIdx]}
                    initial={{ y: "75%", opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-75%", opacity: 0, filter: "blur(4px)" }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 26,
                    }}
                    className="inline-block whitespace-nowrap"
                  >
                    {ROTATING_WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="font-mono text-[var(--text-secondary)] font-normal">
                {"}"}
              </span>
            </span>
            <span className="mt-2 block">INTERVIEW.</span>
          </motion.h1>

          {/* Crisp Single-Line Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.14 }}
            className="mt-6 max-w-lg font-mono text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
          >
            Code-highlighted Q&amp;As · Local tracking · 100-MCQ anti-cheat exam
          </motion.p>

          {/* Centered Progress Hairline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.2 }}
            className="mt-8 w-full max-w-sm"
          >
            <div className="flex items-center justify-between font-mono text-[11px] font-bold">
              <span className="text-[var(--text-secondary)]">MASTERY</span>
              <span className="tabular-nums">
                {hydrated ? `${totalMastered} / ${totalPrepTarget}` : "—"} (
                {hydrated ? overallPercent : 0}%)
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${hydrated ? overallPercent : 0}%` }}
                transition={{ duration: 0.7 }}
                className="h-full bg-[var(--accent)]"
              />
            </div>
          </motion.div>

          {/* Centered Quick-Launch Stack Dock */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {STACKS.map((s) => (
              <Link
                key={s.id}
                href={`/stack/${s.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-3 py-1.5 font-mono text-[11px] font-semibold transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span className="text-[var(--text-secondary)]">{s.code}</span>
                <span>{s.shortName}</span>
              </Link>
            ))}
          </motion.div>

          {/* Scroll Cue */}
          <motion.a
            href="#stacks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-10 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-[var(--text-secondary)] transition hover:text-[var(--accent)]"
          >
            <span>SELECT TRACK</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </motion.a>
        </div>
      </section>

      {/* Stack Matrix */}
      <main id="stacks" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Choose Stack
          </h2>

          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
            {STACK_CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "text-[var(--accent-ink)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-cat-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {visibleStacks.map((stack, idx) => {
            const Icon = STACK_ICONS[stack.id] || Terminal;
            const counts = stackCounts?.[stack.id] || {
              basic: 105,
              medium: 105,
              hard: 105,
            };
            const stackTotal =
              (counts.basic || 0) + (counts.medium || 0) + (counts.hard || 0);

            const stackCompleted = hydrated
              ? TIERS.reduce(
                  (acc, tier) =>
                    acc + (getTier(stack.id, tier.id).completedIds?.length || 0),
                  0
                )
              : 0;

            const stackPercent =
              stackTotal > 0
                ? Math.round((stackCompleted / stackTotal) * 100)
                : 0;

            const spanClass =
              category === "all" && idx < 2
                ? "md:col-span-3 lg:col-span-6"
                : category === "all" && idx >= 5
                ? "md:col-span-3 lg:col-span-6"
                : "md:col-span-3 lg:col-span-4";

            return (
              <motion.div
                key={stack.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className={`group ${spanClass}`}
              >
                <TiltCard
                  maxTilt={5}
                  accentHex={stack.accentHex}
                  className="p-5 hover:border-[var(--accent)]/60"
                >
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                            style={{ color: stack.accentHex }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--text-secondary)]">
                              {stack.code}
                            </span>
                            <h3 className="font-display text-lg font-bold leading-tight">
                              {stack.name}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {stack.tagline}
                            </p>
                          </div>
                        </div>

                        <ProgressRing
                          percentage={stackPercent}
                          size={46}
                          strokeWidth={4.5}
                          color={stack.accentHex}
                        />
                      </div>

                      <div className="mt-5 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3">
                        {TIERS.map((tier) => {
                          const tCount =
                            counts[tier.id] || tier.targetPrepCount;
                          const tProg = hydrated
                            ? getTier(stack.id, tier.id)
                            : { completedIds: [], bestScore: null };
                          const done = tProg.completedIds?.length || 0;
                          const pct =
                            tCount > 0
                              ? Math.min(100, Math.round((done / tCount) * 100))
                              : 0;
                          const unlocked = done >= tCount;

                          return (
                            <Link
                              key={tier.id}
                              href={`/stack/${stack.id}?tier=${tier.id}`}
                              className="block rounded-lg px-2 py-1.5 transition hover:bg-[var(--bg-card)]"
                            >
                              <div className="flex items-center justify-between font-mono text-[11px]">
                                <span className="font-semibold">
                                  {tier.label}{" "}
                                  <span className="text-[var(--text-secondary)]">
                                    {done}/{tCount}
                                  </span>
                                </span>
                                {typeof tProg.bestScore === "number" ? (
                                  <span className="font-bold text-[var(--accent)]">
                                    {tProg.bestScore}%
                                  </span>
                                ) : unlocked ? (
                                  <span className="font-bold text-[var(--accent)]">
                                    QUIZ READY
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                                    <Lock className="h-2.5 w-2.5" /> 100 MCQ
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.5 }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: stack.accentHex }}
                                />
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <Link
                      href={`/stack/${stack.id}`}
                      className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 font-display text-sm font-bold transition group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]"
                    >
                      <span>
                        {stackCompleted > 0 ? "Continue" : "Start Prep"}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
