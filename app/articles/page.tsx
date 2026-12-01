import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { SiteFooter } from "@/components/site-footer";
import { GridPattern } from "@/components/ui/grid-pattern";
import { BlurFade, TextReveal } from "@/components/ui/text-reveal";
import { POSTS } from "@/lib/posts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles | Mohit Kumar",
  description:
    "Peer-reviewed papers and field notes on federated learning, blockchain consensus, payment idempotency, and Java internals.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden border-b border-border pt-32 pb-12 sm:pt-36">
          <GridPattern />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Research & writing / {POSTS.length}
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.9rem,7vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              <TextReveal text="Papers &" />
              <br />
              <TextReveal text="field notes" delay={0.1} className="text-muted-foreground" />
              <span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[14.5px] leading-7 text-muted-foreground">
              Peer-reviewed work and essays on federated learning, blockchain consensus, payment
              idempotency, and Java internals. Every card opens the source.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {POSTS.map((post, index) => (
                <BlurFade
                  key={post.title}
                  delay={Math.min(index, 4) * 0.05}
                  className={cn("h-full", index === 0 && "sm:col-span-2")}
                >
                  <PostCard post={post} featured={index === 0} />
                </BlurFade>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
