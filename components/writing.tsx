import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_POSTS } from "@/lib/posts";
import { MEDIUM } from "@/lib/links";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { BlurFade } from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="04" title="Research & writing">
            Peer-reviewed papers and field notes on federated learning, consensus, and backend systems.
          </SectionHeading>
          <Link
            href="/articles"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[12.5px] font-medium transition-colors hover:bg-muted"
          >
            All articles
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {HOME_POSTS.map((post, index) => (
            <BlurFade
              key={post.title}
              delay={Math.min(index, 4) * 0.05}
              className={cn("h-full", index === 0 && "sm:col-span-2")}
            >
              <PostCard post={post} featured={index === 0} />
            </BlurFade>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[11px] text-muted-foreground">
          <a
            href={MEDIUM}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            view the full archive on Medium
          </a>
        </p>
      </div>
    </section>
  );
}
