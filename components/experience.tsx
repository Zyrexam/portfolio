import type { CSSProperties } from "react";
import { FEDMEET_PAPER } from "@/lib/links";

export type ExperienceEntryData = {
  org: string;
  role: string;
  meta?: string;
  range: string;
  location: string;
  accent: string;
  bullets: string[];
  link?: { label: string; href: string };
};

const NLP_TO_SOLIDITY: ExperienceEntryData = {
  org: "IIT Jodhpur",
  role: "Project, NLP to Solidity Compiler",
  range: "Sep 2025 — Jan 2026",
  location: "Jodhpur, India",
  accent: "#0F766E",
  bullets: [
    "Designed a three-phase pipeline that turns natural-language intent into secure Solidity contracts.",
    "Built validated JSON extraction, rule-constrained generation, and automated compilation repair.",
    "Integrated Slither, Mythril, and Semgrep with LLM-based patching for vulnerability detection and fixes.",
  ],
};

const FEDMEET: ExperienceEntryData = {
  org: "IIT Jodhpur",
  role: "Development and Research Intern",
  meta: "FedMeet, published at ACM ICDCN '26",
  range: "May 2025 — Aug 2025",
  location: "Jodhpur, India",
  accent: "#C2410C",
  bullets: [
    "Federated learning research with FedMeet, reaching 85% accuracy on meeting client sensor data.",
    "Built an IMU-based engagement system with XGBoost and ONNX, achieving 91.19% cross-validation accuracy.",
    "Integrated the model into backend workflows with communication-aware updates and productivity feedback.",
  ],
  link: { label: "Read paper", href: FEDMEET_PAPER },
};

const EDUCATION: ExperienceEntryData = {
  org: "IIT Jodhpur",
  role: "B.Tech, Computer Science",
  range: "2022 — 2026",
  location: "Jodhpur, India",
  accent: "#4B5EA8",
  bullets: [
    "Undergraduate degree focused on distributed systems, system design, backend engineering, and competitive programming.",
  ],
};

export const TIMELINE = [NLP_TO_SOLIDITY, FEDMEET, EDUCATION];
export const FEATURED_EXPERIENCE = FEDMEET;

export function ExperienceEntry({
  entry,
  level = 2,
}: {
  entry: ExperienceEntryData;
  level?: 2 | 3;
}) {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <article className="entry" style={{ "--entry-accent": entry.accent } as CSSProperties}>
      <div className="entry-head">
        <Heading>{entry.role}</Heading>
        <span className="meta">[{entry.range}]</span>
      </div>
      <p className="meta mt-1">
        {entry.org} · {entry.location}
      </p>

      {entry.meta ? <p className="mt-2.5 text-[0.95rem] leading-[1.6]">{entry.meta}</p> : null}

      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] leading-[1.6] text-muted-foreground">
        {entry.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      {entry.link ? (
        <p className="mt-3">
          <a
            href={entry.link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="text-link"
          >
            {entry.link.label} ↗
          </a>
        </p>
      ) : null}
    </article>
  );
}

export function Experience() {
  return (
    <div className="xp">
      {TIMELINE.map((entry, index) => (
        <details key={entry.role} className="xp-item" open={index === 0}>
          <summary className="xp-summary">
            <span className="xp-node" aria-hidden="true" />
            <span className="xp-head">
              <span className="xp-role">{entry.role}</span>
              <span className="xp-meta">
                <span>{entry.org}</span>
                <span className="xp-sep" aria-hidden="true" />
                <span>{entry.location}</span>
                <span className="xp-sep" aria-hidden="true" />
                <span>{entry.range}</span>
              </span>
            </span>
            <svg
              className="xp-chevron"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>

          <div className="xp-body">
            {entry.meta ? <p className="xp-note">{entry.meta}</p> : null}
            <ul>
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {entry.link ? (
              <p className="mt-3">
                <a
                  href={entry.link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-link"
                >
                  {entry.link.label} ↗
                </a>
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
