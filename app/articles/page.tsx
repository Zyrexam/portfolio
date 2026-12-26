import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SectionHead } from "@/components/section-head";
import { ArrowUpRightIcon, CalendarIcon } from "@/components/icons";
import { ESSAYS } from "@/lib/essays";
import { POSTS, type Post } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description:
    "Peer-reviewed papers and engineering essays on federated learning, blockchain consensus, payments, Java internals, and serverless automation.",
  path: "/articles",
});

const READ_LABEL: Record<Post["read"], string> = {
  PAPER: "Read paper",
  ESSAY: "Read more",
  UNPUBLISHED: "Not yet published",
};

function WritingSection({
  id,
  label,
  heading,
  posts,
}: {
  id: string;
  label: string;
  heading: string;
  posts: Post[];
}) {
  return (
    <section aria-labelledby={id}>
      <SectionHead id={id} label={label} title={heading} />
      <ul className="writing-list">
        {posts.map((post) => (
          <li key={post.title} className="writing-item" data-reveal>
            <article className="writing-layout">
              <div className="writing-main">
                <h3 className="writing-title">
                  {post.href ? (
                    post.internal ? (
                      <Link href={post.href}>{post.title}</Link>
                    ) : (
                      <a href={post.href} target="_blank" rel="noreferrer noopener">
                        {post.title}
                      </a>
                    )
                  ) : (
                    post.title
                  )}
                </h3>
                <p className="writing-excerpt">{post.excerpt}</p>
                <p className="writing-date">
                  <CalendarIcon />
                  <span>{post.date}</span>
                  {post.medium ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <a
                        href={post.medium}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-link"
                      >
                        Medium
                      </a>
                    </>
                  ) : null}
                </p>
              </div>

              {post.href ? (
                post.internal ? (
                  <Link
                    href={post.href}
                    className="writing-read"
                    aria-label={`Read ${post.title}`}
                  >
                    {READ_LABEL[post.read]}
                    <span className="writing-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ) : (
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="writing-read"
                    aria-label={`${READ_LABEL[post.read]}: ${post.title} (opens in a new tab)`}
                  >
                    {READ_LABEL[post.read]}
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                )
              ) : (
                <span className="writing-read" aria-hidden="true">
                  {READ_LABEL[post.read]}
                </span>
              )}
            </article>
          </li>
        ))}
      </ul>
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

      <WritingSection
        id="papers-research"
        label="Peer reviewed"
        heading="Papers & research"
        posts={POSTS}
      />

      <div className="section">
        <WritingSection
          id="engineering-essays"
          label="Field notes"
          heading="Essays"
          posts={essays}
        />
      </div>
    </>
  );
}
