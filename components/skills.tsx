const GROUPS = [
  {
    label: "Daily",
    items: ["Go", "Java", "Python", "TypeScript", "SQL"],
  },
  {
    label: "Working knowledge",
    items: [
      "Rust",
      "C++",
      "JavaScript",
      "Solidity",
      "Spring Boot",
      "FastAPI",
      "React",
      "gRPC",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "SQLite",
      "MinIO",
      "WebSocket",
      "FFmpeg",
      "WebRTC",
      "AWS (Lambda, EventBridge, SSM, CDK)",
      "Docker",
      "Linux",
      "Git",
      "Prometheus",
      "Grafana",
      "Ollama",
      "Vercel",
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
