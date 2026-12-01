import { ArrowUpRight } from "lucide-react";
import { FEDMEET_PAPER } from "@/lib/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BlurFade } from "@/components/ui/text-reveal";

type Entry = {
  org: string;
  role: string;
  meta?: string;
  range: string;
  bullets: string[];
  tags: string[];
  link?: { label: string; href: string };
};

const TIMELINE: Entry[] = [
  {
    org: "IIT Jodhpur",
    role: "NLP → Solidity Compiler",
    range: "Sep 2025 to Jan 2026 · Jodhpur, IN",
    bullets: [
      "Designed a three-phase pipeline that turns natural-language intent into secure Solidity contracts.",
      "Built validated JSON extraction, rule-constrained generation, and automated compilation repair.",
      "Integrated Slither, Mythril, and Semgrep with LLM-based patching for vulnerability detection and fixes.",
    ],
    tags: ["Solidity", "Python", "Slither", "Mythril", "Semgrep", "LLM"],
  },
  {
    org: "IIT Jodhpur",
    role: "Federated Learning Researcher",
    meta: "FedMeet, published at ACM ICDCN '26",
    range: "Jun 2025 to Jul 2025 · Jodhpur, IN",
    bullets: [
      "Federated learning research with FedMeet, reaching 85% accuracy on meeting client sensor data.",
      "Built an IMU-based engagement system with XGBoost and ONNX, achieving 91.19% cross-validation accuracy.",
      "Integrated the model into backend workflows with communication-aware updates and productivity feedback.",
    ],
    tags: ["Python", "Flower", "BiLSTM", "XGBoost", "ONNX"],
    link: { label: "Read paper", href: FEDMEET_PAPER },
  },
  {
    org: "IIT Jodhpur",
    role: "B.Tech, Computer Science",
    range: "2022 to 2026 · Jodhpur, IN",
    bullets: [
      "Undergraduate degree focused on distributed systems, system design, backend engineering, and competitive programming.",
    ],
    tags: ["CSE", "LeetCode", "Codeforces", "Systems", "Research"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionHeading index="02" title="Experience">
            Research, teaching, and engineering work on systems that have to keep running.
          </SectionHeading>
        </div>

        <ol className="space-y-3">
          {TIMELINE.map((entry, index) => (
            <li key={entry.role}>
              <BlurFade delay={index * 0.06}>
                <SpotlightCard className="rounded-2xl border border-border bg-card">
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                        {entry.range}
                      </p>
                      <span className="font-mono text-[10.5px] text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.03em]">
                      {entry.role}{" "}
                      <span className="text-[var(--accent)]">@ {entry.org}</span>
                    </h3>
                    {entry.meta ? (
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">{entry.meta}</p>
                    ) : null}

                    <ul className="mt-4 space-y-2.5">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-[13.5px] leading-6 text-muted-foreground"
                        >
                          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-border" />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <ul aria-label="Skills and tools" className="mt-5 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    {entry.link ? (
                      <a
                        href={entry.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent)]"
                      >
                        {entry.link.label}
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : null}
                  </div>
                </SpotlightCard>
              </BlurFade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
