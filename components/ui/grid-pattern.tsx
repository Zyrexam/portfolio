import { cn } from "@/lib/utils";

export function GridPattern({
  className,
  size = 56,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 grid-mask", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
        maskImage: "radial-gradient(ellipse 62% 72% at 50% 0%, #000 30%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 62% 72% at 50% 0%, #000 30%, transparent 100%)",
      }}
    />
  );
}

export function DotMatrix({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
        maskImage: "radial-gradient(ellipse 55% 55% at 50% 45%, #000 10%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 55% 55% at 50% 45%, #000 10%, transparent 100%)",
      }}
    />
  );
}
