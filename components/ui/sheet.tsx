"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { TooltipHint } from "@/components/ui/tooltip";

export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="sheet-backdrop fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm" />
        <Dialog.Popup className="sheet-popup fixed inset-y-0 right-0 z-[80] h-dvh w-full max-w-xl overflow-hidden shadow-2xl outline-none">
          <div className="sheet-panel flex h-full flex-col border-l border-border bg-card text-card-foreground">
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div className="min-w-0">
                <Dialog.Title className="font-display text-xl font-semibold tracking-tight">{title}</Dialog.Title>
                {description ? (
                  <Dialog.Description className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                    {description}
                  </Dialog.Description>
                ) : null}
              </div>
              <TooltipHint label="Close">
                <Dialog.Close
                  aria-label="Close panel"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </Dialog.Close>
              </TooltipHint>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">{children}</div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
