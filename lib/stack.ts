export type StackItem = {
  name: string;
  full?: string;
};

export type StackGroup = {
  label: string;
  items: StackItem[];
};

/**
 * Only tools the projects in this repository actually use, grouped the way
 * STRATEGY.md asks: daily use first, working knowledge second.
 */
export const STACK_GROUPS: StackGroup[] = [
  {
    label: "Daily",
    items: [
      { name: "Go" },
      { name: "Java" },
      { name: "Python" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    label: "Working knowledge",
    items: [
      { name: "Rust" },
      { name: "C++" },
      { name: "JavaScript" },
      { name: "Spring Boot" },
      { name: "FastAPI" },
      { name: "React" },
      { name: "gRPC" },
      { name: "WebSocket" },
      { name: "WebRTC" },
      { name: "Kafka" },
      { name: "Redis" },
      { name: "PostgreSQL" },
      { name: "SQLite" },
      { name: "MinIO" },
      { name: "FFmpeg" },
      { name: "AWS", full: "AWS (Lambda, EventBridge, SSM, CDK)" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "Git" },
      { name: "Prometheus" },
      { name: "Grafana" },
      { name: "Ollama" },
      { name: "Vercel" },
    ],
  },
];
