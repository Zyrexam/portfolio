import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ESSAYS } from "@/lib/essays";
import { POSTS, type Post } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Peer-reviewed papers and engineering essays on federated learning, blockchain consensus, payments, Java internals, and serverless automation.",
  alternates: { canonical: "/articles" },
};

const KIND_META: Record<Post["read"], { label: string; accent: string }> = {
  PAPER: { label: "Paper", accent: "#0B5C56" },
  ESSAY: { label: "Essay", accent: "#9E3306" },
  UNPUBLISHED: { label: "In review", accent: "#384B91" },
};

const TITLE_LINK =
  "hover:underline decoration-accent decoration-[1.5px] underline-offset-[0.2em]";

function WritingSection({
  id,
  heading,
  posts,
}: {
  id: string;
  heading: string;
  posts: Post[];
}) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-[1.15rem]">
        {heading}
      </h2>

      <ol className="writing-list">
        {posts.map((post) => {
          const kind = KIND_META[post.read];
          return (
            <li
              key={post.title}
              className="writing-item"
              style={{ "--post-accent": kind.accent } as CSSProperties}
            >
              <div className="writing-meta">
                <span className="writing-kind">{kind.label}</span>
                <p className="meta writing-date">{post.date}</p>
              </div>

              <div>
                <h3 className="text-[1.06rem] leading-snug">
                  {post.href ? (
                    post.internal ? (
                      <Link href={post.href} className={TITLE_LINK}>
                        {post.title}
                      </Link>
                    ) : (
                      <a
                        href={post.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={TITLE_LINK}
                      >
                        {post.title}
                      </a>
                    )
                  ) : (
                    post.title
                  )}
                </h3>

                <p className="mt-1.5 text-[0.93rem] leading-[1.6] text-muted-foreground">
                  {post.excerpt}
                </p>

                {post.href ? (
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9rem]">
                    {post.internal ? (
                      <Link href={post.href} className="text-link">
                        Read <span className="writing-arrow">→</span>
                      </Link>
                    ) : (
                      <a
                        href={post.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-link"
                      >
                        Read <span className="writing-arrow">↗</span>
                      </a>
                    )}
                    {post.medium ? (
                      <a
                        href={post.medium}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-link"
                      >
                        Medium <span className="writing-arrow">↗</span>
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="meta mt-2.5 text-[0.82rem]">Not yet published</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function ArticlesPage() {
  const essays: Post[] = ESSAYS.map((essay) => ({
    date: essay.date,
    read: "ESSAY",
    title: essay.title,
    excerpt: essay.summary,
    href: `/articles/${essay.slug}`,
    internal: true,
    medium: essay.medium,
  }));

  return (
    <>
      <PageHeader
        title="Writing"
        description="Peer-reviewed papers and field notes on federated learning, consensus, payments, Java internals, and serverless automation."
      />

      <WritingSection id="papers-research" heading="Papers & research" posts={POSTS} />

      <div className="mt-14">
        <WritingSection id="engineering-essays" heading="Field notes & essays" posts={essays} />
      </div>
    </>
  );
}
