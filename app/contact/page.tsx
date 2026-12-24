import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ContactSection } from "@/components/contact-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Mohit Kumar about backend, distributed-systems, and AI infrastructure roles.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Hiring for backend, distributed systems, or AI infrastructure? LinkedIn is the fastest way to reach me, or send a note below."
      />
      <ContactSection id="contact" heading={false} />
    </>
  );
}
