import type { Metadata } from "next";

/**
 * Page-level metadata. The root layout keeps only the title template, so
 * canonical and Open Graph values never leak from one route to another.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}
