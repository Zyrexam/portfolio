const GROUPS = [
  {
    label: "Languages",
    items: ["Java", "Go", "Python", "C++", "TypeScript", "JavaScript", "Kotlin", "SQL", "Solidity"],
  },
  {
    label: "Frameworks and data",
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
    label: "Cloud, tools and systems",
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
    <div className="stack">
      {GROUPS.map((group) => (
        <section key={group.label}>
          <h2 className="text-[1.05rem]">{group.label}</h2>
          <p className="mt-1 text-muted-foreground">{group.items.join(", ")}</p>
        </section>
      ))}
    </div>
  );
}
