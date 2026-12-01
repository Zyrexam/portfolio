"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/projects";
import { ArchitectureFlow } from "@/components/ui/architecture-flow";
import { BentoGrid, BentoItem } from "@/components/ui/bento-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { Sheet } from "@/components/ui/sheet";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TooltipHint } from "@/components/ui/tooltip";
import { BlurFade } from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

const SPANS = [7, 5, 4, 4, 4, 6, 6, 4, 4, 4, 4];
const HOME_SPANS = [5, 7, 4, 4, 4, 8];
const CATEGORIES: Array<"All" | ProjectCategory> = ["All", "Systems", "AI", "Real-time"];

export function ProjectsShowcase({
  projects,
  id,
  title,
  description,
  showFilters = false,
  ctaHref,
  ctaLabel,
}: {
  projects: Project[];
  id?: string;
  title?: string;
  description?: string;
  showFilters?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const available = useMemo(
    () => CATEGORIES.filter((item) => item === "All" || projects.some((p) => p.category === item)),
    [projects]
  );

  const visible = useMemo(
    () => (category === "All" ? projects : projects.filter((p) => p.category === category)),
    [category, projects]
  );

  const spans = ctaHref ? HOME_SPANS : SPANS;

  return (
    <section id={id} className="scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          {title ? (
            <SectionHeading index="01" title={title}>
              {description}
            </SectionHeading>
          ) : (
            <div />
          )}

          {showFilters ? (
            <div className="flex w-fit flex-wrap gap-1 rounded-full border border-border bg-card/60 p-1">
              {available.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={active}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                      active ? "text-background" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="project-filter"
                        className="absolute inset-0 rounded-full bg-foreground"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{item}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <BlurFade className="mt-10">
          <BentoGrid>
            {visible.map((project, index) => (
              <BentoItem key={project.title} span={spans[index % spans.length]}>
                <SpotlightCard className="group/card h-full rounded-2xl border border-border bg-card transition-colors hover:border-[var(--line-strong)]">
                  <article className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {project.n} / {project.category}
                      </span>
                      <div className="relative z-10 flex items-center gap-1.5">
                        {project.href ? (
                          <TooltipHint label="GitHub">
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} on GitHub`}
                              className="grid size-7 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                              <Code2 className="size-3.5" />
                            </a>
                          </TooltipHint>
                        ) : null}
                        <span
                          aria-hidden
                          className="grid size-7 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover/card:bg-muted group-hover/card:text-foreground"
                        >
                          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
                        </span>
                      </div>
                    </div>

                    <h3
                      className={cn(
                        "mt-6 font-display font-semibold tracking-[-0.04em]",
                        project.featured ? "text-[26px] sm:text-[32px]" : "text-[21px] sm:text-[23px]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-[var(--accent)]"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-3 max-w-[52ch] text-[13px] leading-6 text-muted-foreground">
                      {project.desc}
                    </p>

                    <ArchitectureFlow stages={project.flow} className="mt-5" />

                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 ? (
                          <span className="px-1 py-0.5 font-mono text-[10px] text-muted-foreground">
                            +{project.tags.length - 4}
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-4 flex items-center gap-4 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                        <span>{project.flow.length} stages</span>
                        <span>{project.tags.length} tools</span>
                        <span className="ml-auto inline-flex items-center gap-1 text-[var(--accent)]">
                          Case study
                          <ArrowRight className="size-3" />
                        </span>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </BentoItem>
            ))}
            {ctaHref ? (
              <BentoItem span={4}>
                <Link
                  href={ctaHref}
                  className="group flex h-full min-h-44 flex-col justify-between rounded-2xl border border-border bg-[var(--surface-2)] p-6 transition-colors hover:border-[var(--line-strong)]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Archive
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.04em]">
                    {ctaLabel ?? "View all projects"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent)]">
                    Browse all
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </BentoItem>
            ) : null}
          </BentoGrid>
        </BlurFade>

      </div>

      <Sheet
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.title ?? ""}
        description={selected ? `${selected.n} · ${selected.kicker} · ${selected.year}` : undefined}
      >
        {selected ? <CaseStudy project={selected} /> : null}
      </Sheet>
    </section>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const linkClass =
    "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90";

  return (
    <div>
      <p className="text-[15px] leading-7 text-muted-foreground">{project.detail.problem}</p>
      <ArchitectureFlow stages={project.flow} className="mt-6" />

      <div className="mt-8">
        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          Architecture
        </h3>
        <ol className="mt-4 space-y-0">
          {project.detail.architecture.map((step, index) => (
            <li key={step} className="flex gap-4 border-t border-border py-3.5 last:border-b">
              <span className="font-mono text-[10.5px] text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[13.5px] leading-6 text-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8">
        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          Key engineering decisions
        </h3>
        <ul className="mt-3 space-y-2.5">
          {project.detail.decisions.map((decision) => (
            <li key={decision} className="flex gap-3 text-[13.5px] leading-6 text-muted-foreground">
              <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-[var(--accent)]" />
              {decision}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          Stack
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 font-mono text-[10.5px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" className={linkClass}>
            <Code2 className="size-4" />
            Source
          </a>
        ) : null}
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-muted"
          >
            <ExternalLink className="size-4" />
            Live
          </a>
        ) : null}
      </div>
    </div>
  );
}
