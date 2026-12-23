"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Moon, ShieldCheck, Sun, WifiOff } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { usePrepProgress } from "@/lib/storage";
import { TOTAL_PREP_QUESTIONS, STACKS, TIERS } from "@/data/stacks";

export default function Navbar({ quizLocked = false }) {
  const { theme, toggleTheme } = useTheme();
  const { state, hydrated } = usePrepProgress();

  const totalCompleted = STACKS.reduce((acc, stack) => {
    return (
      acc +
      TIERS.reduce((tAcc, tier) => {
        const key = `${stack.id}:${tier.id}`;
        return tAcc + (state.tiers?.[key]?.completedIds?.length || 0);
      }, 0)
    );
  }, 0);

  const totalTarget = TOTAL_PREP_QUESTIONS;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {quizLocked ? (
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-mono text-sm font-bold text-[var(--accent-ink)]">
                P/
              </div>
              <span className="font-display text-lg font-bold tracking-tight">
                prepgram
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-rose-500/40 bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-400">
                <ShieldCheck className="h-3 w-3" />
                LOCKED
              </span>
            </div>
          ) : (
            <Link href="/" className="group flex items-center gap-2.5">
              <motion.div
                whileHover={{ rotate: -6, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-mono text-sm font-bold text-[var(--accent-ink)]"
              >
                P/
              </motion.div>
              <span className="font-display text-lg font-bold tracking-tight">
                prepgram
              </span>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] md:inline-flex">
            <WifiOff className="h-3 w-3 text-[var(--accent)]" />
            <span>LOCAL</span>
          </div>

          {hydrated && (
            <>
              <div className="hidden items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] font-bold sm:inline-flex">
                <Flame className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{state.streak?.count || 1}D</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-[11px] font-bold">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="tabular-nums">
                  {totalCompleted}/{totalTarget}
                </span>
              </div>
            </>
          )}

          {!quizLocked && (
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--accent)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--text-primary)]" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
