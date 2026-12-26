import Link from "next/link";
import type { ProjectCardData } from "@/lib/projects";
import { ProjectPreview } from "@/components/project-preview";
import { TechChip } from "@/components/tech-chip";
import { ArrowRightIcon, GitHubIcon } from "@/components/icons";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <li className="project-card" data-category={project.category} data-reveal>
      <Link
        href={`/projects/${project.slug}`}
        className="project-cover"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProjectPreview src={project.image} title={project.title} />
      </Link>

      <div className="project-body">
        <p className="project-role">
          <span className="project-cat-dot" aria-hidden="true" />
          {project.role} · {project.kicker}
        </p>

        <div className="project-head">
          <h3 className="project-title">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>

          {project.href ? (
            <div className="project-links">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="project-icon-link"
                aria-label={`${project.title} source on GitHub (opens in a new tab)`}
                title="Source on GitHub"
              >
                <GitHubIcon />
              </a>
            </div>
          ) : null}
        </div>

        <p className="project-brief">{project.summary}</p>

        <div className="project-tech">
          <p className="project-tech-label">Technologies</p>
          <div className="project-tech-row">
            <ul className="project-tiles" aria-label={`${project.title} stack`}>
              {project.tags.map((tag) => (
                <TechChip key={tag} name={tag} variant="tile" />
              ))}
            </ul>
            <Link href={`/projects/${project.slug}`} className="project-details">
              View Details <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
