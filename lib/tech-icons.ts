/**
 * Symbols live in /stack-icons.svg. Each entry also carries the official docs
 * link and icon color used by the Abhi-style tech pills and project tiles.
 */
export type TechMeta = {
  icon: string;
  href: string;
  color: string;
};

export const TECH_META: Record<string, TechMeta> = {
  Go: { icon: "go", href: "https://go.dev/", color: "#00ADD8" },
  Java: { icon: "java", href: "https://dev.java/", color: "#E76F00" },
  Python: { icon: "python", href: "https://www.python.org/", color: "#3776AB" },
  TypeScript: {
    icon: "typescript",
    href: "https://www.typescriptlang.org/",
    color: "#3178C6",
  },
  SQL: { icon: "sql", href: "https://en.wikipedia.org/wiki/SQL", color: "#00758F" },
  Rust: { icon: "rust", href: "https://www.rust-lang.org/", color: "#111111" },
  "C++": { icon: "cplusplus", href: "https://isocpp.org/", color: "#00599C" },
  JavaScript: {
    icon: "javascript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    color: "#B8860B",
  },
  "Spring Boot": {
    icon: "springboot",
    href: "https://spring.io/projects/spring-boot",
    color: "#6DB33F",
  },
  FastAPI: { icon: "fastapi", href: "https://fastapi.tiangolo.com/", color: "#009688" },
  React: { icon: "react", href: "https://react.dev/", color: "#087EA4" },
  gRPC: { icon: "grpc", href: "https://grpc.io/", color: "#244C5A" },
  WebSocket: {
    icon: "websocket",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
    color: "#4B5563",
  },
  WebRTC: { icon: "webrtc", href: "https://webrtc.org/", color: "#333333" },
  Kafka: { icon: "kafka", href: "https://kafka.apache.org/", color: "#231F20" },
  Redis: { icon: "redis", href: "https://redis.io/", color: "#DC382D" },
  PostgreSQL: {
    icon: "postgresql",
    href: "https://www.postgresql.org/",
    color: "#4169E1",
  },
  SQLite: { icon: "sqlite", href: "https://www.sqlite.org/", color: "#003B57" },
  MinIO: { icon: "minio", href: "https://min.io/", color: "#C72C48" },
  FFmpeg: { icon: "ffmpeg", href: "https://ffmpeg.org/", color: "#007808" },
  AWS: { icon: "aws", href: "https://aws.amazon.com/", color: "#FF9900" },
  Docker: { icon: "docker", href: "https://www.docker.com/", color: "#2496ED" },
  Linux: { icon: "linux", href: "https://www.kernel.org/", color: "#111111" },
  Git: { icon: "git", href: "https://git-scm.com/", color: "#F05032" },
  Prometheus: {
    icon: "prometheus",
    href: "https://prometheus.io/",
    color: "#E6522C",
  },
  Grafana: { icon: "grafana", href: "https://grafana.com/", color: "#F46800" },
  Ollama: { icon: "ollama", href: "https://ollama.com/", color: "#111111" },
  Vercel: { icon: "vercel", href: "https://vercel.com/", color: "#000000" },
};
