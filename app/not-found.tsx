import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="section-label">Page not found</p>
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1 className="not-found-lead">This page doesn&apos;t exist.</h1>
      <p className="mt-2 text-muted-foreground">
        The address may be old, or the page may have moved.
      </p>
      <div className="not-found-links">
        <Link href="/" className="btn">
          Go home
        </Link>
        <Link href="/projects" className="btn btn-quiet">
          See projects
        </Link>
      </div>
    </section>
  );
}
