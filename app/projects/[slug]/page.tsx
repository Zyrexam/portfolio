import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { ProjectPreview } from "@/components/project-preview";
import { PROJECTS, projectSlug } from "@/lib/projects";

type Params = { slug: string };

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

  return {
    title: project.title,
    description: project.detail.problem,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => projectSlug(item) === slug);

  if (!project) {
    notFound();
  }

  return (
    <article>
      <PageHeader title={project.title} description={project.detail.problem} />
      <p className="meta">
        {project.kicker} · {project.year}
      </p>

      {project.image ? (
        <div className="mt-6 rounded-[14px] border border-border bg-foreground/[0.04] p-2">
          <ProjectPreview src={project.image} title={project.title} priority />
        </div>
      ) : null}

      <p className="mt-6">{project.desc}</p>

      <section className="mt-10">
        <h2 className="text-[1.15rem]">Architecture</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          {project.detail.architecture.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-[1.15rem]">Decisions</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5">
          {project.detail.decisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-[1.15rem]">Stack</h2>
        <p className="mt-3">{project.tags.join(", ")}</p>
      </section>

      <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5">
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
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            className="text-link"
          >
            Live ↗
          </a>
        ) : null}
        <Link href="/projects" className="text-link">
          All projects
        </Link>
      </div>
    </article>
  );
}
