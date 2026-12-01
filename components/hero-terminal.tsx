"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const TABS = ["whoami", "stack", "now"] as const;
type Tab = (typeof TABS)[number];

const ROWS: Record<Tab, { label: string; value: string; accent?: boolean }[]> = {
  whoami: [
    { label: "name", value: "mohit kumar" },
    { label: "focus", value: "backend & distributed systems" },
    { label: "school", value: "iit jodhpur · cse '26" },
    { label: "status", value: "open to full-time roles", accent: true },
  ],
  stack: [
    { label: "langs", value: "go · java · python · ts" },
    { label: "data", value: "kafka · redis · postgres" },
    { label: "ops", value: "docker · aws · github actions" },
    { label: "systems", value: "jobs · payments · rate limits" },
  ],
  now: [
    { label: "building", value: "durable job pipelines" },
    { label: "reading", value: "distributed systems papers" },
    { label: "writing", value: "backend field notes" },
    { label: "open to", value: "full-time swe roles", accent: true },
  ],
};

export function HeroTerminal() {
  const [tab, setTab] = useState<Tab>("whoami");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card/80 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
          <span className="size-2 rounded-full bg-[var(--line-strong)]" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
          mohit@portfolio: ~
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-[var(--accent)]" />
          live
        </span>
      </div>

      <div className="flex items-center gap-1 border-b border-border px-3 py-2">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            aria-pressed={tab === item}
            className={cn(
              "rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors",
              tab === item
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="mr-1 text-[var(--accent)]">$</span>
            {item}
          </button>
        ))}
      </div>

      <div className="min-h-[196px] px-5 py-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 font-mono text-[12.5px]"
          >
            {ROWS[tab].map((row) => (
              <div key={row.label} className="grid grid-cols-[76px_minmax(0,1fr)] gap-3">
                <span className="text-muted-foreground">{row.label}</span>
                <span className={row.accent ? "text-[var(--accent)]" : "text-foreground"}>
                  {row.value}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-border px-5 py-3 font-mono text-[10px] text-muted-foreground">
        <span>backend · systems · research</span>
        <span>jodhpur, in</span>
      </div>
    </div>
  );
}
