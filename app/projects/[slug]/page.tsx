import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/project-preview";
import { TechChip } from "@/components/tech-chip";
import { PROJECTS, projectSlug } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: projectSlug(project) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => projectSlug(item) === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return pageMetadata({
    title: project.title,
    description: project.detail.tagline,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => projectSlug(item) === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="project-detail measure">
      <div className="detail-top">
        <Link href="/projects" className="text-link">
          ← All projects
        </Link>
      </div>

      <header>
        <p className="section-label">
          {project.kicker} · {project.year}
        </p>
        <h1 className="detail-title">{project.title}</h1>
        <p className="mt-2 text-muted-foreground">{project.detail.tagline}</p>

        <div className="detail-meta">
          <span className="meta">{project.role}</span>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-link"
            >
              Source ↗
            </a>
          ) : null}
        </div>

        <ul className="stack-chips mt-4" aria-label={`${project.title} stack`}>
          {project.tags.map((tag) => (
            <TechChip key={tag} name={tag} />
          ))}
        </ul>
      </header>

      <div className="detail-cover">
        <ProjectPreview src={project.image} title={project.title} />
        <a
          href={project.image}
          target="_blank"
          rel="noreferrer noopener"
          className="detail-zoom text-link"
        >
          View full diagram ↗
        </a>
      </div>

      <p className="detail-intro">{project.detail.problem}</p>

      {project.result ? (
        <section className="detail-section">
          <h2 className="detail-heading">Result</h2>
          <p className="mt-4">{project.result}</p>
        </section>
      ) : null}

      <section className="detail-section">
        <h2 className="detail-heading">
          Architecture{" "}
          <span className="detail-count">{project.detail.architecture.length} steps</span>
        </h2>
        <ol className="detail-list">
          {project.detail.architecture.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="detail-section">
        <h2 className="detail-heading">
          Decisions{" "}
          <span className="detail-count">{project.detail.decisions.length}</span>
        </h2>
        <ul className="detail-list">
          {project.detail.decisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ul>
      </section>

      {project.detail.limits?.length ? (
        <section className="detail-section">
          <h2 className="detail-heading">
            Limits{" "}
            <span className="detail-count">{project.detail.limits.length}</span>
          </h2>
          <ul className="detail-list">
            {project.detail.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <footer className="detail-footer">
        <Link href="/projects" className="text-link">
          ← All projects
        </Link>
      </footer>
    </article>
  );
}
