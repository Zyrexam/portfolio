import Link from "next/link";
import { WorkList } from "@/components/work-list";
import { ExperienceEntry, FEATURED_EXPERIENCE } from "@/components/experience";
import { PROJECTS } from "@/lib/projects";
import { GITHUB, LINKEDIN, RESUME, TWITTER } from "@/lib/links";

export default function Home() {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <section>
        <h1 className="text-[clamp(1.35rem,5.4vw,2.05rem)]">Hi, I&apos;m Mohit Kumar.</h1>
        <p className="meta mt-1">Backend and distributed systems · Go, Java, Rust, Python</p>

        <nav aria-label="Social links" className="mt-2 flex items-center gap-2.5">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex size-7 items-center justify-center rounded-sm text-foreground/85 transition-colors hover:text-accent motion-reduce:transition-none"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.18 0-1.15.41-2.08 1.08-2.82-.11-.26-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.04 10.04 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.91-4.8 5.17.38.33.71.97.71 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
            </svg>
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="inline-flex size-7 items-center justify-center rounded-sm text-foreground/85 transition-colors hover:text-accent motion-reduce:transition-none"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
          <a
            href={TWITTER}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="X (Twitter)"
            title="X (Twitter)"
            className="inline-flex size-7 items-center justify-center rounded-sm text-foreground/85 transition-colors hover:text-accent motion-reduce:transition-none"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
            </svg>
          </a>
        </nav>

        <div className="mt-5 space-y-3.5">
          <p>
            I&apos;m a software engineer (IIT Jodhpur &apos;26) building reliable backend
            systems, distributed workflows, and applied AI. Most of my work is keeping uploads,
            queues, and payments from losing state when things fail.
          </p>
          <p>
            That spans a durable Go workflow engine, a Kafka video pipeline, a Rust agent
            workspace, and peer-reviewed research at ACM ICDCN &apos;26 and Elsevier TCS. Read my{" "}
            <Link href="/articles" className="text-link">
              papers and writing
            </Link>
            , or download my{" "}
            <a href={RESUME} className="text-link" target="_blank" rel="noreferrer noopener">
              résumé
            </a>
            .
          </p>
        </div>

        <p className="mt-4 text-[0.95rem]">
          Currently building{" "}
          <Link href="/projects/caper" className="text-link">
            Caper
          </Link>{" "}
          and{" "}
          <Link href="/projects/workflow-engine" className="text-link">
            Workflow-Engine
          </Link>
          .
        </p>

        <p className="meta mt-3">Sikar, India · open to full-time roles</p>
      </section>

      <section className="mt-12" aria-labelledby="home-projects">
        <h2 id="home-projects" className="text-[1.15rem]">
          Projects
        </h2>
        <div className="mt-5">
          <WorkList projects={featured} />
        </div>
        <Link href="/projects" className="text-link mt-6 inline-block">
          All projects
        </Link>
      </section>

      <section className="mt-14" aria-labelledby="home-experience">
        <h2 id="home-experience" className="text-[1.15rem]">
          Experience
        </h2>
        <div className="mt-5">
          <ExperienceEntry entry={FEATURED_EXPERIENCE} level={3} />
        </div>
        <Link href="/experience" className="text-link mt-6 inline-block">
          All experience
        </Link>
      </section>
    </>
  );
}
