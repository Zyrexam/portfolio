import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Post } from "@/lib/posts";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
        <span>{post.date}</span>
        <span>{post.read}</span>
      </div>

      <h3
        className={cn(
          "mt-4 font-display font-semibold tracking-[-0.035em]",
          featured ? "max-w-[30ch] text-[26px] leading-[1.1] sm:text-[32px]" : "text-[19px] leading-snug"
        )}
      >
        {post.title}
      </h3>

      <p
        className={cn(
          "mt-2.5 leading-6 text-muted-foreground",
          featured ? "max-w-[56ch] text-[14px]" : "line-clamp-3 text-[13px]"
        )}
      >
        {post.excerpt}
      </p>

      <div className="mt-auto pt-6">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.12em]">
          {post.href ? (
            <>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors group-hover/post:text-foreground">
                Read
                <ArrowUpRight className="size-3 transition-transform duration-300 group-hover/post:-translate-y-0.5 group-hover/post:translate-x-0.5" />
              </span>
              <ExternalLink className="size-3 text-muted-foreground" />
            </>
          ) : (
            <span className="text-muted-foreground">Not yet released</span>
          )}
        </div>
      </div>
    </>
  );

  return (
    <SpotlightCard
      className={cn(
        "h-full rounded-2xl border border-border transition-colors hover:border-[var(--line-strong)]",
        featured ? "bg-[var(--surface-2)]" : "bg-card"
      )}
    >
      {post.href ? (
        <a
          href={post.href}
          target="_blank"
          rel="noreferrer"
          className="group/post flex h-full flex-col p-6"
        >
          {body}
        </a>
      ) : (
        <div className="flex h-full flex-col p-6">{body}</div>
      )}
    </SpotlightCard>
  );
}
