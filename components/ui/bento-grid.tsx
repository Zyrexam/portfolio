import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const SPAN: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12", className)}>
      {children}
    </div>
  );
}

export function BentoItem({
  children,
  className,
  span = 4,
}: {
  children: ReactNode;
  className?: string;
  span?: number;
}) {
  return <div className={cn("min-w-0", SPAN[span] ?? SPAN[4], className)}>{children}</div>;
}
