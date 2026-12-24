import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Experience } from "@/components/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Research and engineering work across distributed systems, federated learning, and Solidity tooling.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        description="Research and engineering at IIT Jodhpur: NLP to Solidity, federated learning, and a B.Tech in computer science."
      />
      <Experience />
    </>
  );
}
