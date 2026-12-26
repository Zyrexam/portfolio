"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { ProjectCardData } from "@/lib/projects";

export function ProjectsBrowser({ projects }: { projects: ProjectCardData[] }) {
  const [active, setActive] = useState<string | null>(null);

  const counts = new Map<string, number>();
  for (const project of projects) {
    counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
  }
  const categories = [...counts.keys()];

  const filtered = active
    ? projects.filter((project) => project.category === active)
    : projects;

  return (
    <>
      <div
        className="filter-row"
        role="group"
        aria-label="Filter projects by category"
        data-reveal
      >
        <button
          type="button"
          className="filter-link"
          aria-pressed={active === null}
          onClick={() => setActive(null)}
        >
          All <span className="filter-count">{projects.length}</span>
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="filter-link"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
          >
            {category} <span className="filter-count">{counts.get(category)}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} projects shown
      </p>

      {filtered.length === 0 ? (
        <p className="mt-8">
          {active ? `No projects are in ${active}.` : "No projects yet."}{" "}
          {active ? (
            <button type="button" className="text-link" onClick={() => setActive(null)}>
              Clear the filter
            </button>
          ) : null}
        </p>
      ) : (
        <ol className="project-grid mt-6" aria-label="Projects">
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </ol>
      )}
    </>
  );
}
