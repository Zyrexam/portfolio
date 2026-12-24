import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectsBrowser } from "@/components/projects-browser";
import { PROJECTS, projectCardData } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Backend systems, AI infrastructure, and real-time products, with the architecture and decisions behind each one.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="Selected systems work with architecture notes, plus smaller engineering builds."
      />
      <h2 className="sr-only">All projects</h2>
      <ProjectsBrowser projects={PROJECTS.map(projectCardData)} />
    </>
  );
}
