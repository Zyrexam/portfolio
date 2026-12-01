import type { Post } from "@/lib/posts";

export function PostCard({ post: p }: { post: Post }) {
  const content = (
    <div className="relative flex flex-1 flex-col">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em]" style={{ color: "var(--ws-text-muted)" }}>
        <span>{p.n} · {p.date}</span>
        <span>{p.read}</span>
      </div>
      <h3 className="mt-4 text-[16px] font-semibold leading-tight tracking-[-0.02em]" style={{ color: "var(--ws-text-primary)" }}>{p.title}</h3>
      <p className="mt-2 text-[13px] leading-[1.6]" style={{ color: "var(--ws-text-muted)" }}>{p.excerpt}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full border px-2.5 py-1 text-[11px] font-medium" style={{ borderColor: "var(--ws-border-subtle)", color: "var(--ws-titanium)", background: "rgba(244,245,246,0.05)" }}>{t}</span>
        ))}
      </div>
      {p.href ? (
        <div className="mt-auto flex items-center justify-between border-t pt-5" style={{ borderColor: "var(--ws-border-subtle)" }}>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] transition group-hover:gap-2.5" style={{ color: "var(--ws-text-secondary)" }}>
            READ <span className="transition group-hover:translate-x-1">→</span>
          </span>
          <span className="font-mono text-[11px]" style={{ color: "var(--ws-text-muted)" }}>↗</span>
        </div>
      ) : (
        <div className="mt-auto border-t pt-5 text-[11px] font-semibold tracking-[0.12em]" style={{ borderColor: "var(--ws-border-subtle)", color: "var(--ws-text-muted)" }}>NOT YET RELEASED</div>
      )}
    </div>
  );
  const className = "group relative flex h-full flex-col rounded-[20px] border p-6 transition";
  const style = {
    background: "var(--ws-surface-1)",
    borderColor: "var(--ws-border-subtle)",
  };

  return p.href ? (
    <a
      href={p.href}
      target="_blank"
      rel="noreferrer"
      className={`${className} hover:-translate-y-1 hover:border-[var(--ws-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ws-focus-ring)]`}
      style={style}
    >
      {content}
    </a>
  ) : (
    <article className={className} style={style}>
      {content}
    </article>
  );
}
