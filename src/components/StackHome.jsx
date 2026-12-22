"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  BookOpenCheck,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import Navbar from "./Navbar";
import TiltCard from "./TiltCard";
import HeroSpecimen from "./HeroSpecimen";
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

const TICKER_ITEMS = [
  "Semantic HTML5 & ARIA",
  "Closures & Event Loop",
  "React Fiber & Suspense",
  "Node.js Streams & libuv",
  "MongoDB Aggregation",
  "Core Web Vitals (LCP/INP)",
  "Redis Rate Limiting",
  "Zero Client Answer Keys",
  "100-MCQ Proctored Exam",
  "HMAC-SHA256 Verification",
];

export default function StackHome({ stackCounts }) {
  const { state, hydrated, getTier } = usePrepProgress();
  const [category, setCategory] = useState("all");

  const visibleStacks =
    category === "all"
      ? STACKS
      : STACKS.filter((s) => s.category === category);

  const totalPrepTarget = STACKS.reduce((sum, s) => {
    const c = stackCounts?.[s.id];
    return (
      sum +
      (c
        ? (c.basic || 0) + (c.medium || 0) + (c.hard || 0)
        : 315)
    );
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

  const totalQuizzesPassed = STACKS.reduce(
    (sum, s) =>
      sum +
      TIERS.reduce((tSum, t) => {
        const hist = getTier(s.id, t.id).quizHistory || [];
        return tSum + (hist.some((h) => h.passed) ? 1 : 0);
      }, 0),
    0
  );

  return (
    <div className="min-h-screen bg-drafting-grid">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Split Hero */}
        <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF4D1A]" />
              <span>07 Tech Tracks • {totalPrepTarget.toLocaleString()} Q&As • 2,100 MCQs</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="font-display mt-5 text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Click a stack card.{" "}
              <span className="text-[#FF4D1A]">Drill real interviews.</span>{" "}
              Pass the anti-cheat exam.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              Structured preparation across HTML &amp; CSS, JavaScript, React.js,
              Node.js, MERN, Frontend, and Backend Systems. Every tier unlocks a
              100-question proctored MCQ test derived from your study cards—running
              100% offline with zero database.
            </motion.p>

            {/* Telemetry Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-7 grid grid-cols-3 gap-3 sm:max-w-lg"
            >
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Mastered
                </p>
                <p className="font-display mt-1 text-2xl font-bold tabular-nums">
                  {hydrated ? totalMastered : "—"}
                  <span className="text-xs font-normal text-[var(--text-secondary)]">
                    /{totalPrepTarget}
                  </span>
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Passed
                </p>
                <p className="font-display mt-1 text-2xl font-bold tabular-nums text-emerald-500">
                  {hydrated ? totalQuizzesPassed : "—"}
                  <span className="text-xs font-normal text-[var(--text-secondary)]">
                    /21
                  </span>
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Streak
                </p>
                <p className="font-display mt-1 text-2xl font-bold tabular-nums text-[#FF4D1A]">
                  {hydrated ? `${state.streak?.count || 1}d` : "—"}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive 3D Specimen Widget */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <HeroSpecimen />
          </motion.div>
        </section>

        {/* Kinetic Topic Marquee */}
        <section className="mt-10 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5">
          <div className="animate-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((topic, idx) => (
              <span
                key={idx}
                className="mx-5 inline-flex items-center gap-2.5 font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1A]" />
                {topic}
              </span>
            ))}
          </div>
        </section>

        {/* Tech Stack Selector */}
        <section className="mt-12">
          <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D1A]">
                CURRICULUM INDEX
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Select a Tech Stack
              </h2>
            </div>

            {/* Animated Category Tabs */}
            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1">
              {STACK_CATEGORIES.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`relative rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "text-white"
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
                        className="absolute inset-0 rounded-lg bg-[#FF4D1A]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Tilt Stack Cards */}
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                      acc +
                      (getTier(stack.id, tier.id).completedIds?.length || 0),
                    0
                  )
                : 0;

              const stackPercent =
                stackTotal > 0
                  ? Math.round((stackCompleted / stackTotal) * 100)
                  : 0;

              return (
                <motion.div
                  key={stack.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className="group"
                >
                  <TiltCard
                    maxTilt={6}
                    accentHex={stack.accentHex}
                    className="p-6 hover:border-zinc-500/50"
                  >
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        {/* Card Top Coordinate Row */}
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
                                {stack.code} // {stack.tagText}
                              </span>
                              <h3 className="font-display text-xl font-bold tracking-tight">
                                {stack.name}
                              </h3>
                            </div>
                          </div>

                          <ProgressRing
                            percentage={stackPercent}
                            size={48}
                            strokeWidth={4.5}
                            color={stack.accentHex}
                          />
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {stack.description}
                        </p>

                        {/* Topic Tags */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {stack.topics.slice(0, 4).map((topic) => (
                            <span
                              key={topic}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>

                        {/* Tier Progress Matrix */}
                        <div className="mt-5 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3.5">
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
                              <div key={tier.id} className="space-y-1">
                                <div className="flex items-center justify-between font-mono text-[11px]">
                                  <span className="font-semibold">
                                    {tier.label.toUpperCase()}{" "}
                                    <span className="text-[var(--text-secondary)]">
                                      {done}/{tCount}
                                    </span>
                                  </span>
                                  {typeof tProg.bestScore === "number" ? (
                                    <span className="font-bold text-emerald-500">
                                      QUIZ {tProg.bestScore}%
                                    </span>
                                  ) : unlocked ? (
                                    <span className="font-bold text-[#FF4D1A]">
                                      QUIZ READY
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
                                      <Lock className="h-2.5 w-2.5" /> 100 MCQ
                                    </span>
                                  )}
                                </div>
                                <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-500/20">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.6 }}
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: stack.accentHex }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <Link
                        href={`/stack/${stack.id}`}
                        className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--text-primary)] px-4 py-3 font-display text-sm font-bold text-[var(--bg-primary)] transition hover:border-[#FF4D1A] hover:bg-[#FF4D1A] hover:text-white"
                      >
                        <span>
                          {stackCompleted > 0
                            ? "Continue Preparation"
                            : "Open Study Track"}
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* System Architecture Strip */}
        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BookOpenCheck,
              num: "01",
              title: "Focused Q&A Cards",
              desc: "Click any tech stack to step through Basic, Medium, and Hard questions one card at a time with syntax-highlighted code snippets.",
            },
            {
              icon: Terminal,
              num: "02",
              title: "Local Offline Tracking",
              desc: "Mastered questions, bookmarks, resume index, and streak state persist locally—zero database or internet required.",
            },
            {
              icon: ShieldCheck,
              num: "03",
              title: "Proctored 100-MCQ Exam",
              desc: "Finishing a tier unlocks a 100-MCQ test with server-signed shuffling, zero client answer keys, and active tab/DevTools proctoring.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#FF4D1A]">
                    STEP // {item.num}
                  </span>
                  <Icon className="h-4 w-4 text-[var(--text-secondary)]" />
                </div>
                <h3 className="font-display mt-3 text-base font-bold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
