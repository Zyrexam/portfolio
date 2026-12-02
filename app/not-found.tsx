import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section>
      <h1 className="text-[clamp(1.35rem,5.4vw,2.05rem)]">404</h1>
      <p className="mt-4">This page doesn&apos;t exist.</p>
      <p className="mt-4">
        <Link href="/" className="text-link">
          Go home
        </Link>{" "}
        or{" "}
        <Link href="/projects" className="text-link">
          see the projects
        </Link>
        .
      </p>
    </section>
  );
}
