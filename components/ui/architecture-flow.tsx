import { Fragment } from "react";
import { cn } from "@/lib/utils";

export function ArchitectureFlow({
  stages,
  className,
}: {
  stages: string[];
  className?: string;
}) {
  return (
    <div aria-hidden data-architecture-flow className={cn("flex items-center gap-1 sm:gap-1.5", className)}>
      {stages.map((stage, index) => (
        <Fragment key={stage}>
          {index > 0 ? <span className="h-px min-w-0.5 flex-1 bg-border sm:min-w-1" /> : null}
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] whitespace-nowrap sm:text-[9px]",
              index === 0
                ? "border-[var(--line-strong)] bg-[var(--surface-2)] text-foreground"
                : "border-border bg-muted/30 text-muted-foreground"
            )}
          >
            {index === 0 ? (
              <span className="size-1 rounded-full bg-[var(--accent)]" />
            ) : null}
            {stage}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
