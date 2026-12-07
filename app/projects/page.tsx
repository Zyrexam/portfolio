import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectsBrowser } from "@/components/projects-browser";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend systems, AI infrastructure, and real-time products, with the architecture and decisions behind each one.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="Selected systems work with architecture notes, plus smaller engineering builds."
      />
      <ProjectsBrowser projects={PROJECTS} />
    </>
  );
}
