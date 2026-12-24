import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ESSAYS } from "@/lib/essays";
import { pageMetadata } from "@/lib/metadata";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return ESSAYS.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = ESSAYS.find((item) => item.slug === slug);

  if (!essay) {
    return { title: "Essay not found" };
  }

  const base = pageMetadata({
    title: essay.title,
    description: essay.summary,
    path: `/articles/${slug}`,
  });

  return {
    ...base,
    openGraph: {
      type: "article",
      title: essay.title,
      description: essay.summary,
      publishedTime: essay.dateISO,
      url: `/articles/${slug}`,
    },
  };
}

export default async function EssayPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const essay = ESSAYS.find((item) => item.slug === slug);

  if (!essay) {
    notFound();
  }

  const { Body } = essay;

  return (
    <article className="measure">
      <header className="page-header">
        <p className="section-label">
          Essay · <time dateTime={essay.dateISO}>{essay.date}</time>
        </p>
        <h1 className="mt-2">{essay.title}</h1>
        <p>{essay.summary}</p>
      </header>

      <div className="prose">
        <Body />
      </div>

      <footer className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-[0.95rem]">
        <a
          href={essay.medium}
          target="_blank"
          rel="noreferrer noopener"
          className="text-link"
        >
          Also on Medium ↗
        </a>
        <Link href="/articles" className="text-link">
          All writing
        </Link>
      </footer>
    </article>
  );
}
