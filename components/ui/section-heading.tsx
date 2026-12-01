import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  title,
  children,
  className,
}: {
  index: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-xl", className)}>
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--accent)]">{index}</span>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{title}</h2>
      </div>
      {children ? (
        <p className="mt-3 max-w-lg text-[14.5px] leading-6 text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}
