"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldCheck, Terminal } from "lucide-react";
import CodeBlock from "./CodeBlock";
import TiltCard from "./TiltCard";

const SPECIMENS = [
  {
    id: "reactjs",
    label: "React Fiber",
    badge: "HARD // 084",
    question: "Why does React require a stable key instead of array index for dynamic lists?",
    language: "jsx",
    code: `// Unstable index breaks Fiber state reconciliation
{items.map((item) => (
  <Row key={item.id} item={item} />
))}`,
    takeaway: "Keys pair Fiber nodes across renders by identity, not position.",
  },
  {
    id: "javascript",
    label: "Event Loop",
    badge: "MEDIUM // 042",
    question: "What is the exact execution order between Promise microtasks and setTimeout?",
    language: "javascript",
    code: `setTimeout(() => console.log("macro"), 0);
Promise.resolve().then(() => console.log("micro"));
console.log("sync"); // sync -> micro -> macro`,
    takeaway: "The entire microtask queue drains before the next macrotask.",
  },
  {
    id: "nodejs",
    label: "Node Streams",
    badge: "HARD // 019",
    question: "How does stream.pipeline() prevent memory spikes during large file reads?",
    language: "javascript",
    code: `import { pipeline } from "node:stream/promises";
await pipeline(readStream, gzip, writeStream);`,
    takeaway: "pipeline() propagates backpressure and cleans up descriptors on error.",
  },
  {
    id: "backend",
    label: "Rate Limit",
    badge: "MEDIUM // 063",
    question: "How do you enforce atomic token-bucket rate limiting in Redis?",
    language: "javascript",
    code: `const remaining = await redis.eval(
  TOKEN_BUCKET_LUA, 1, key, capacity, refillRate, now
);`,
    takeaway: "Lua scripts execute atomically in Redis, preventing race conditions.",
  },
];

export default function HeroSpecimen() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SPECIMENS[activeIdx];

  return (
    <TiltCard maxTilt={6} accentHex="#FF4D1A" className="group p-5 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold">
          <Terminal className="h-3.5 w-3.5 text-[#FF4D1A]" />
          <span>SPECIMEN_CARD</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
          <ShieldCheck className="h-3 w-3" />
          HMAC VERIFIED
        </span>
      </div>

      {/* Interactive Tabs */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {SPECIMENS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                isActive
                  ? "text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="specimen-tab-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-[#FF4D1A]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Specimen Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
          className="mt-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#FF4D1A]">
              {current.badge}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
              <Check className="h-3 w-3" /> Mastered
            </span>
          </div>

          <p className="font-display text-base font-bold leading-snug">
            {current.question}
          </p>

          <CodeBlock
            code={current.code}
            language={current.language}
            compact
            allowCopy={false}
          />

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
            <span className="font-mono font-bold text-[var(--text-primary)]">
              TAKEAWAY:{" "}
            </span>
            {current.takeaway}
          </div>
        </motion.div>
      </AnimatePresence>
    </TiltCard>
  );
}

