import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Skills } from "@/components/skills";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Stack",
  description:
    "Languages, frameworks, and infrastructure used for backend systems, distributed workflows, and real-time products.",
  path: "/stack",
});

export default function StackPage() {
  return (
    <>
      <PageHeader
        title="Stack"
        description="Languages, frameworks, and infrastructure I use for backend systems, distributed workflows, and real-time products."
      />
      <Skills />
    </>
  );
}
