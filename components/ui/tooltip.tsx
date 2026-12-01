"use client";

import type { ReactElement, ReactNode } from "react";
import { Tooltip } from "@base-ui/react/tooltip";

export function TooltipProvider({ children }: { children: ReactNode }) {
  return <Tooltip.Provider delay={350}>{children}</Tooltip.Provider>;
}

export function TooltipHint({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={children} />
      <Tooltip.Portal>
        <Tooltip.Positioner sideOffset={8} className="z-[90]">
          <Tooltip.Popup
            role="tooltip"
            className="tooltip-popup rounded-md border border-border bg-popover px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-popover-foreground shadow-md"
          >
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
