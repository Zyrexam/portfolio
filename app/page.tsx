import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/section-head";
import { SocialLinks } from "@/components/social-links";
import { ProjectCard } from "@/components/project-card";
import { Experience } from "@/components/experience";
import { TechChip } from "@/components/tech-chip";
import { CalendarIcon, FileTextIcon, MessageIcon } from "@/components/icons";
import { PROJECTS, projectCardData } from "@/lib/projects";
import { STACK_GROUPS } from "@/lib/stack";
import { ESSAYS } from "@/lib/essays";
import { RESUME } from "@/lib/links";
import heroBanner from "../public/profile/hero-banner-retro.png";
import profileImage from "../public/profile.jpg";

const description =
  "Software engineer (IIT Jodhpur '26) building reliable backend systems, distributed workflows, and applied AI. Go, Java, Rust, and Python.";

export const metadata: Metadata = {
  title: { absolute: "Mohit Kumar — Backend and distributed systems" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: "Mohit Kumar — Backend and distributed systems",
    description,
    url: "/",
    locale: "en_IN",
    siteName: "Mohit Kumar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Kumar — Backend and distributed systems",
    description,
  },
};

export default function Home() {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 2);
  const stack = STACK_GROUPS.flatMap((group) => group.items);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="corner-frame hero-banner">
          <div className="hero-banner-frame">
            <Image
              src={heroBanner}
              alt=""
              priority
              unoptimized
              className="hero-banner-img"
            />
          </div>
        </div>

        <div className="hero-identity">
          <div className="hero-avatar">
            <div className="hero-avatar-inner">
              <Image
                src={profileImage}
                alt="Mohit Kumar"
                priority
                unoptimized
                className="hero-avatar-img"
              />
            </div>
          </div>
          <p className="hero-hand" aria-hidden="true">
            <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M59 30C45 9 25 5 7 14M16 4 6 14l12 5" />
            </svg>
            <span>systems that keep state</span>
          </p>
        </div>

        <div className="hero-info">
          <div className="hero-heading">
            <h1 id="hero-title" className="hero-title">
              Mohit Kumar
            </h1>
            <p className="hero-role">Backend &amp; Distributed Systems Engineer</p>

            <div className="hero-actions">
              <a className="btn" href={RESUME} target="_blank" rel="noreferrer noopener">
                <FileTextIcon className="btn-icon" />
                Resume
              </a>
              <Link className="btn btn-quiet" href="/contact">
                <MessageIcon className="btn-icon" />
                Let&apos;s Talk
              </Link>
            </div>
          </div>

          <div className="hero-bio">
            <p>
              I&apos;m Mohit, a software engineer (IIT Jodhpur &apos;26) building backend
              systems, distributed workflows, and applied AI. I care about what happens
              when things fail mid-flight — a dropped upload, a retried payment, a killed
              worker — and whether the system still ends up in the right state.
            </p>
            <p>
              I&apos;ve built Caper, a terminal coding agent; PeerFleet, browser-to-browser
              file transfer; VideoScale, a Kafka video pipeline; and a fault-tolerant RAG
              engine, alongside peer-reviewed research at ACM ICDCN &apos;26 and Elsevier
              TCS.
            </p>
            <Link href="/experience" className="hero-more">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>

          <SocialLinks />

          <div className="hero-aside">
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              Available for full-time roles · Sikar, India
            </p>
            <p className="hero-now">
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
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-projects">
        <SectionHead id="home-projects" label="Featured" title="Projects" />
        <ol className="project-grid project-grid-home">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={projectCardData(project)} />
          ))}
        </ol>
        <div className="show-all">
          <Link href="/projects" className="show-all-link">
            Show all projects
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="home-experience">
        <SectionHead id="home-experience" label="Featured" title="Experience" />
        <Experience limit={2} level={3} />
        <div className="show-all">
          <Link href="/experience" className="show-all-link">
            Show all work experience
          </Link>
        </div>
      </section>

      <section className="section" aria-labelledby="home-stack">
        <SectionHead id="home-stack" title="Tech Stack" upper />
        <ul className="stack-chips">
          {stack.map((item) => (
            <TechChip key={item.name} name={item.name} full={item.full} />
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="home-writing">
        <SectionHead id="home-writing" label="Featured" title="Writing" />
        <ol className="writing-list">
          {ESSAYS.slice(0, 3).map((essay) => (
            <li key={essay.slug} className="writing-item">
              <article className="writing-layout">
                <div className="writing-main">
                  <h3 className="writing-title">
                    <Link href={`/articles/${essay.slug}`}>{essay.title}</Link>
                  </h3>
                  <p className="writing-excerpt">{essay.summary}</p>
                  <p className="writing-date">
                    <CalendarIcon />
                    <time dateTime={essay.dateISO}>{essay.date}</time>
                  </p>
                </div>
                <Link
                  href={`/articles/${essay.slug}`}
                  className="writing-read"
                  aria-label={`Read ${essay.title}`}
                >
                  Read more <span className="writing-arrow" aria-hidden="true">→</span>
                </Link>
              </article>
            </li>
          ))}
        </ol>
        <div className="show-all">
          <Link href="/articles" className="show-all-link">
            Show all writing
          </Link>
        </div>
      </section>
    </>
  );
}
