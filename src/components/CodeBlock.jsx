"use client";

import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Check, Copy, Terminal } from "lucide-react";

const LANGUAGE_ALIASES = {
  html: "markup",
  xml: "markup",
  svg: "markup",
  js: "javascript",
  javascript: "javascript",
  jsx: "jsx",
  css: "css",
  json: "json",
  bash: "bash",
  sh: "bash",
};

const LANGUAGE_LABELS = {
  html: "HTML5",
  markup: "HTML5",
  css: "CSS3",
  javascript: "JS",
  jsx: "JSX",
  json: "JSON",
  bash: "BASH",
};

export default function CodeBlock({
  code,
  language = "javascript",
  allowCopy = true,
  compact = false,
}) {
  const [copied, setCopied] = useState(false);

  if (!code || !code.trim()) return null;

  const prismLang = LANGUAGE_ALIASES[language?.toLowerCase()] || "javascript";
  const label = LANGUAGE_LABELS[language?.toLowerCase()] || language || "CODE";

  const handleCopy = async () => {
    if (!allowCopy) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-[#262934] bg-[#0b0c10] text-zinc-100 ${
        allowCopy ? "" : "select-none"
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#1e212b] bg-[#12141b] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#F5A524]" />
          <span className="font-mono text-[11px] font-bold tracking-wider text-zinc-300">
            {label}
          </span>
        </div>

        {allowCopy && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2d3a] bg-[#191b24] px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-300 transition hover:border-[#F5A524] hover:text-white cursor-pointer"
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-400">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>COPY</span>
              </>
            )}
          </button>
        )}
      </div>

      <Highlight theme={themes.vsDark} code={code.trim()} language={prismLang}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} overflow-x-auto font-mono ${
              compact ? "p-3 text-xs leading-5" : "p-4 text-[13px] leading-6"
            }`}
            style={{ ...style, background: "transparent", margin: 0 }}
          >
            {tokens.map((line, i) => {
              const lineProps = getLineProps({ line });
              return (
                <div
                  key={i}
                  {...lineProps}
                  className={`${lineProps.className || ""} table-row`}
                >
                  <span className="table-cell select-none pr-4 text-right text-[11px] text-zinc-600">
                    {i + 1}
                  </span>
                  <span className="table-cell whitespace-pre">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
