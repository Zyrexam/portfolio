import type { CSSProperties } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { projectSlug } from "@/lib/projects";

export function WorkList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="meta">No projects to show.</p>;
  }

  return (
    <ol className="work-list">
      {projects.map((project) => (
        <li
          key={project.title}
          className="entry"
          style={{ "--entry-accent": project.accent } as CSSProperties}
        >
          <div className="entry-head">
            <h3 className="work-title">
              <Link href={`/projects/${projectSlug(project)}`}>{project.title}</Link>
            </h3>
            <span className="meta">[{project.category}]</span>
          </div>
          <p className="work-kicker">
            {project.role} · {project.kicker} · {project.year}
          </p>
          <p className="work-desc">{project.desc}</p>
          {project.href ? (
            <p className="mt-2">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-link text-[0.9rem]"
              >
                Source ↗
              </a>
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
