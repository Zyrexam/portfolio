import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { POSTS, type Post } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Peer-reviewed papers and field notes on federated learning, blockchain consensus, payment idempotency, and Java internals.",
  alternates: { canonical: "/articles" },
};

const KIND_META: Record<Post["read"], { label: string; accent: string }> = {
  PAPER: { label: "Paper", accent: "#0B5C56" },
  ESSAY: { label: "Essay", accent: "#9E3306" },
  UNPUBLISHED: { label: "In review", accent: "#384B91" },
};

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
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={id} className="text-[1.15rem]">
          {heading}
        </h2>
        <span className="meta">{String(posts.length).padStart(2, "0")}</span>
      </div>
      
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
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:underline decoration-accent decoration-[1.5px] underline-offset-[0.2em]"
                    >
                      {post.title}
                    </a>
                  ) : (
                    post.title
                  )}
                </h3>

                <p className="mt-1.5 text-[0.93rem] leading-[1.6] text-muted-foreground">
                  {post.excerpt}
                </p>

                {post.href ? (
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-link mt-2.5 inline-block text-[0.9rem]"
                  >
                    Read <span className="writing-arrow">↗</span>
                  </a>
                ) : (
                  <p className="meta mt-2.5 text-[0.82rem]">
                    Not yet published
                  </p>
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
  const papers = POSTS.filter((post) => post.read !== "ESSAY");
  const essays = POSTS.filter((post) => post.read === "ESSAY");

  return (
    <>
      <PageHeader
        title="Writing"
        description="Peer-reviewed papers and field notes on federated learning, consensus, payments, and Java internals."
      />

      <WritingSection
        id="papers-research"
        heading="Papers & research"
        posts={papers}
      />

      <div className="mt-14">
        <WritingSection
          id="engineering-essays"
          heading="Field notes & essays"
          posts={essays}
        />
      </div>
    </>
  );
}
