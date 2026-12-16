"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines: { indent?: number; tokens: { text: string; cls?: string }[] }[] = [
  { tokens: [{ text: "const ", cls: "kw" }, { text: "paul", cls: "var" }, { text: ": " }, { text: "Developer", cls: "type" }, { text: " = {" }] },
  { indent: 1, tokens: [{ text: "name", cls: "prop" }, { text: ": " }, { text: '"Paul"', cls: "str" }, { text: "," }] },
  { indent: 1, tokens: [{ text: "role", cls: "prop" }, { text: ": " }, { text: '"Software Developer"', cls: "str" }, { text: "," }] },
  {
    indent: 1,
    tokens: [
      { text: "stack", cls: "prop" },
      { text: ": [" },
      { text: '"React"', cls: "str" },
      { text: ", " },
      { text: '"Next.js"', cls: "str" },
      { text: ", " },
      { text: '"Node.js"', cls: "str" },
      { text: "]," },
    ],
  },
  { indent: 1, tokens: [{ text: "trainedAt", cls: "prop" }, { text: ": " }, { text: '"Codetrain"', cls: "str" }, { text: "," }] },
  { indent: 1, tokens: [{ text: "loves", cls: "prop" }, { text: ": " }, { text: '"solving real problems"', cls: "str" }, { text: "," }] },
  { indent: 1, tokens: [{ text: "status", cls: "prop" }, { text: ": " }, { text: '"open_to_opportunities"', cls: "str" }, { text: "," }] },
  { tokens: [{ text: "};" }] },
];

export function CodeWindow() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,_rgba(79,140,255,0.18),_transparent)] blur-2xl"
      />
      <div className="overflow-hidden rounded-2xl border border-border-strong bg-background-inset shadow-2xl shadow-black/20">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-md bg-background-elevated px-2.5 py-1 font-mono text-[11px] text-foreground-muted">
            paul.ts
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
          <div
            aria-hidden
            className="select-none text-right text-foreground-muted/40"
          >
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div>
            {lines.map((line, i) => (
              <div key={i} style={{ paddingLeft: (line.indent ?? 0) * 16 }}>
                {line.tokens.map((token, j) => (
                  <span
                    key={j}
                    className={
                      token.cls === "kw"
                        ? "text-[#c792ea]"
                        : token.cls === "var"
                          ? "text-[#82aaff]"
                          : token.cls === "type"
                            ? "text-[#22d3ee]"
                            : token.cls === "prop"
                              ? "text-[#e7eaf2]"
                              : token.cls === "str"
                                ? "text-[#a3e635]"
                                : "text-foreground-muted"
                    }
                  >
                    {token.text}
                  </span>
                ))}
                {i === lines.length - 1 ? (
                  <motion.span
                    aria-hidden
                    className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent-2"
                    animate={reduce ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
                    transition={
                      reduce
                        ? undefined
                        : { duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }
                    }
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
