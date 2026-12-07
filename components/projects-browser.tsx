"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectPreview } from "@/components/project-preview";
import type { Project } from "@/lib/projects";
import { projectSlug } from "@/lib/projects";

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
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
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        <button
          type="button"
          className="filter-link"
          aria-pressed={active === null}
          onClick={() => setActive(null)}
        >
          All{" "}
          <span className="filter-count">{projects.length}</span>
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="filter-link"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
          >
            {category}{" "}
            <span className="filter-count">{counts.get(category)}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8">
          No projects are in {active}.{" "}
          <button type="button" className="text-link" onClick={() => setActive(null)}>
            Clear the filter
          </button>
          .
        </p>
      ) : (
        <ol className="project-grid" aria-label="Projects">
          {filtered.map((project, index) => (
            <ProjectCard key={project.title} project={project} priority={index === 0} />
          ))}
        </ol>
      )}
    </>
  );
}

function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const slug = projectSlug(project);

  return (
    <li className="project-card">
      <Link
        href={`/projects/${slug}`}
        className="group mb-3 block overflow-hidden rounded-[8px]"
      >
        <ProjectPreview
          src={project.image}
          title={project.title}
          priority={priority}
          interactive
        />
      </Link>

      <h2 className="work-title project-card-title">
        <Link href={`/projects/${slug}`}>{project.title}</Link>
      </h2>
      <p className="meta project-card-meta">
        {project.kicker} · {project.year}
      </p>

      <p className="project-card-desc">{project.brief ?? project.detail.tagline}</p>

      <ul className="project-card-tags" aria-label={`${project.title} stack`}>
        {project.tags.slice(0, 3).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="project-card-links">
        <Link href={`/projects/${slug}`} className="text-link">
          Case study →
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
    </li>
  );
}
