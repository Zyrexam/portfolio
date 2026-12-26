import { TechChip } from "@/components/tech-chip";
import { FEDMEET_PAPER } from "@/lib/links";

type ExperienceEntryData = {
  mark: string;
  org: string;
  role: string;
  badge?: "Project" | "Research";
  meta?: string;
  range: string;
  location: string;
  bullets: string[];
  techs: string[];
  link?: { label: string; href: string };
};

const NLP_TO_SOLIDITY: ExperienceEntryData = {
  mark: "IJ",
  org: "IIT Jodhpur",
  role: "NLP to Solidity Compiler",
  badge: "Project",
  range: "Sep 2025 — Jan 2026",
  location: "Jodhpur, India",
  bullets: [
    "Designed a three-phase pipeline that turns natural-language intent into secure Solidity contracts.",
    "Built validated JSON extraction, rule-constrained generation, and automated compilation repair.",
    "Integrated Slither, Mythril, and Semgrep with LLM-based patching for vulnerability detection and fixes.",
  ],
  techs: ["Python", "Slither", "Mythril", "Semgrep"],
};

const FEDMEET: ExperienceEntryData = {
  mark: "IJ",
  org: "IIT Jodhpur",
  role: "Development and Research Intern",
  badge: "Research",
  meta: "FedMeet · published at ACM ICDCN '26",
  range: "May 2025 — Aug 2025",
  location: "Jodhpur, India",
  bullets: [
    "Federated learning research with FedMeet, reaching 85% accuracy on meeting client sensor data.",
    "Built an IMU-based engagement system with XGBoost and ONNX, achieving 91.19% cross-validation accuracy.",
    "Integrated the model into backend workflows with communication-aware updates and productivity feedback.",
  ],
  techs: ["Python", "XGBoost", "ONNX"],
  link: { label: "Read paper", href: FEDMEET_PAPER },
};

const EDUCATION: ExperienceEntryData = {
  mark: "IJ",
  org: "IIT Jodhpur",
  role: "B.Tech, Computer Science",
  range: "2022 — 2026",
  location: "Jodhpur, India",
  bullets: [
    "Undergraduate degree focused on distributed systems, system design, backend engineering, and competitive programming.",
  ],
  techs: ["C++", "Java", "Python"],
};

const TIMELINE = [NLP_TO_SOLIDITY, FEDMEET, EDUCATION];

export function ExperienceEntry({
  entry,
  level = 2,
}: {
  entry: ExperienceEntryData;
  level?: 2 | 3;
}) {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <article className="xp-card" data-reveal>
      <div className="xp-row">
        <div className="xp-logo" aria-hidden="true">
          {entry.mark}
        </div>

        <div className="xp-main">
          <div className="xp-title-row">
            <Heading className="xp-title">{entry.role}</Heading>
            {entry.badge ? (
              <span
                className={
                  entry.badge === "Research"
                    ? "xp-badge xp-badge-green"
                    : "xp-badge"
                }
              >
                {entry.badge}
              </span>
            ) : null}
          </div>
          <p className="xp-sub">
            {entry.org}
            {entry.meta ? ` · ${entry.meta}` : ""}
          </p>
        </div>

        <div className="xp-meta">
          <span>{entry.range}</span>
          <span>{entry.location}</span>
        </div>
      </div>

      <div className="xp-body">
        <p className="xp-subhead">What I&apos;ve done</p>
        <ul className="xp-bullets">
          {entry.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        {entry.techs.length ? (
          <div className="xp-tech">
            <p className="xp-tech-label">Technologies &amp; Tools</p>
            <ul className="project-tiles mt-3">
              {entry.techs.map((tech) => (
                <TechChip key={tech} name={tech} variant="tile" />
              ))}
            </ul>
          </div>
        ) : null}

        {entry.link ? (
          <div className="xp-links">
            <a
              href={entry.link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-link"
            >
              {entry.link.label} ↗
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function Experience({ limit, level = 2 }: { limit?: number; level?: 2 | 3 }) {
  const entries = limit ? TIMELINE.slice(0, limit) : TIMELINE;

  return (
    <div className="xp-list">
      {entries.map((entry) => (
        <ExperienceEntry key={entry.role} entry={entry} level={level} />
      ))}
    </div>
  );
}
