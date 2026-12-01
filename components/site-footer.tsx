import { ArrowUp } from "lucide-react";
import { GITHUB, LINKEDIN, MEDIUM } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.03em]">
              mohit<span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Backend systems, distributed workflows, and reliable APIs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted-foreground">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
              LinkedIn
            </a>
            <a href={MEDIUM} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
              Medium
            </a>
            <a href="#about" className="inline-flex items-center gap-1 text-foreground">
              Back to top
              <ArrowUp className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
