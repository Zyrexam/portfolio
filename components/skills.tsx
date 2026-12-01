import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BlurFade } from "@/components/ui/text-reveal";

const GROUPS = [
  {
    label: "Languages",
    items: ["Java", "Go", "Python", "C++", "TypeScript", "JavaScript", "Kotlin", "SQL", "Solidity"],
  },
  {
    label: "Frameworks & data",
    items: [
      "Spring Boot",
      "FastAPI",
      "React",
      "REST APIs",
      "gRPC",
      "Redis",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    label: "Cloud, tools & systems",
    items: [
      "AWS (S3, EC2)",
      "GCP",
      "Docker",
      "Kubernetes",
      "Linux",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Postman",
      "Prometheus",
      "Grafana",
      "Ollama",
      "IntelliJ IDEA",
      "Android Studio",
      "VS Code",
      "Distributed systems",
      "System design",
      "Caching strategies",
      "Scalability",
      "Federated learning",
      "Consensus protocols",
      "NLP",
      "LLM systems",
    ],
  },
];

export function Skills() {
  return (
    <section id="stack" className="scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="03" title="Stack">
            The languages, services, and systems tools I reach for when a product has to stay up.
          </SectionHeading>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {GROUPS.reduce((sum, group) => sum + group.items.length, 0)} tools · 3 layers
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {GROUPS.map((group, index) => (
            <BlurFade key={group.label} delay={index * 0.06} className="h-full">
              <SpotlightCard className="h-full rounded-2xl border border-border bg-card">
                <div className="flex h-full flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">
                      {group.label}
                    </h3>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-muted/30 px-2.5 py-1 font-mono text-[10.5px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
