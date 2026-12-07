import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { LINKEDIN, RESUME } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mohit Kumar about backend, distributed-systems, and AI infrastructure roles.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Hiring for backend, distributed systems, or AI infrastructure? LinkedIn is the fastest way to reach me."
      />

      <p>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noreferrer noopener"
          className="text-link"
        >
          Message me on LinkedIn ↗
        </a>
      </p>
      <p className="mt-2 text-[0.95rem]">
        Prefer the record first? Download my{" "}
        <a href={RESUME} target="_blank" rel="noreferrer noopener" className="text-link">
          résumé
        </a>
        .
      </p>

      <section
        aria-labelledby="contact-form-heading"
        className="mt-10 border-t border-border pt-8"
      >
        <h2 id="contact-form-heading" className="text-[1.15rem]">
          Send a message
        </h2>
        <p className="meta mt-2">
          If LinkedIn is not convenient, send a note here and I&apos;ll reply by email.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
