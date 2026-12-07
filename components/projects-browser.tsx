"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectPreview } from "@/components/project-preview";
import type { Project } from "@/lib/projects";
import { projectSlug } from "@/lib/projects";

const FILTERS = ["Go", "Java", "Rust", "Python", "TypeScript", "Kafka"];

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null);

  const filtered = active
    ? projects.filter((project) =>
        project.tags.some((tag) => tag.toLowerCase() === active.toLowerCase())
      )
    : projects;
  const featured = filtered.filter((project) => project.featured);
  const more = filtered.filter((project) => !project.featured);

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by stack">
        <button
          type="button"
          className="filter-link"
          aria-pressed={active === null}
          onClick={() => setActive(null)}
        >
          All
        </button>
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className="filter-link"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8">
          No projects use {active}.{" "}
          <button type="button" className="text-link" onClick={() => setActive(null)}>
            Clear the filter
          </button>
          .
        </p>
      ) : null}

      {featured.length > 0 ? (
        <section aria-labelledby="selected-work" className="mt-10">
          <h2 id="selected-work" className="text-[1.15rem]">
            Selected work
          </h2>

          <ol className="mt-4">
            {featured.map((project, index) => {
              const slug = projectSlug(project);
              return (
                <li key={project.title} className="project-item -mx-2 px-2 pt-5 pb-0.5">
                  {project.image ? (
                    <Link
                      href={`/projects/${slug}`}
                      className="group block rounded-[14px] border border-border bg-foreground/[0.04] p-2 transition-colors hover:border-foreground/40"
                    >
                      <ProjectPreview
                        src={project.image}
                        title={project.title}
                        priority={index === 0}
                        interactive
                      />
                    </Link>
                  ) : null}

                  <div className="mt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="work-title text-[1.15rem]">
                        <Link href={`/projects/${slug}`}>{project.title}</Link>
                      </h3>
                      <span className="meta shrink-0">
                        {project.kicker} · {project.year}
                      </span>
                    </div>

                    <p className="mt-2 text-[0.95rem] leading-[1.6] text-muted-foreground">
                      {project.desc}
                    </p>
                    <p className="meta mt-2">{project.role}</p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <ul
                        className="flex flex-wrap gap-1.5"
                        aria-label={`${project.title} stack`}
                      >
                        <li className="rounded-sm bg-foreground px-2 py-0.5 text-[0.75rem] font-bold text-background">
                          {project.category}
                        </li>
                        {project.tags.slice(0, 4).map((tag) => (
                          <li
                            key={tag}
                            className="rounded-sm border border-border bg-foreground/[0.04] px-2 py-0.5 text-[0.75rem] text-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center gap-4 text-[0.88rem]">
                        <Link href={`/projects/${slug}`} className="text-link">
                          Architecture →
                        </Link>
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-link"
                          >
                            GitHub ↗
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}

      {more.length > 0 ? (
        <section
          className="mt-14 border-t border-border pt-10"
          aria-labelledby="more-projects"
        >
          <h2 id="more-projects" className="text-[1.15rem]">
            More projects
          </h2>

          <ol className="mt-4 divide-y divide-border">
            {more.map((project) => {
              const slug = projectSlug(project);
              return (
                <li
                  key={project.title}
                  className="-mx-3 rounded-[8px] px-3 py-5 transition-colors hover:bg-foreground/[0.035] motion-reduce:transition-none"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="work-title text-[1.05rem]">
                        <Link href={`/projects/${slug}`}>{project.title}</Link>
                      </h3>
                      <span className="meta">
                        {project.role} · {project.year}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-[0.85rem]">
                      <Link href={`/projects/${slug}`} className="text-link">
                        Details
                      </Link>
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-link"
                        >
                          GitHub ↗
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-1.5 text-[0.9rem] leading-[1.55] text-muted-foreground">
                    {project.brief ?? project.desc}
                  </p>

                  <p className="meta mt-2 text-[0.8rem]">{project.tags.join(" · ")}</p>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}
    </>
  );
}
