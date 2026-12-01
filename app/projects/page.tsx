import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { SiteFooter } from "@/components/site-footer";
import { GridPattern } from "@/components/ui/grid-pattern";
import { TextReveal } from "@/components/ui/text-reveal";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Mohit Kumar",
  description:
    "Selected software projects spanning video processing, durable workflows, real-time products, backend systems, and AI infrastructure.",
};

const CATEGORIES: ProjectCategory[] = ["Systems", "AI", "Real-time"];

export default function ProjectsPage() {
  const counts = CATEGORIES.map((category) => ({
    label: category,
    value: PROJECTS.filter((project) => project.category === category).length,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden border-b border-border pt-32 pb-12 sm:pt-36">
          <GridPattern />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              All projects / {PROJECTS.length}
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.9rem,7vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              <TextReveal text="Selected work" />
              <span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[14.5px] leading-7 text-muted-foreground">
              Video processing, resumable workflows, rate limiting, encrypted real-time rooms, and
              retrieval-augmented generation. Open any card for the architecture and the decisions behind
              it.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {counts.map((count) => (
                <span key={count.label} className="inline-flex items-baseline gap-2">
                  <span className="text-base font-semibold text-foreground">{count.value}</span>
                  {count.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <ProjectsShowcase projects={PROJECTS} showFilters />
      </main>

      <SiteFooter />
    </div>
  );
}
