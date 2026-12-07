type StackItem = {
  name: string;
  icon: string;
  full?: string;
};

type StackGroup = {
  path: string;
  daily?: boolean;
  items: StackItem[];
};

type StackColumn = {
  comment: string;
  groups: StackGroup[];
};

const COLUMNS: StackColumn[] = [
  {
    comment: "Daily",
    groups: [
      {
        path: "stack/daily",
        daily: true,
        items: [
          { name: "Go", icon: "go" },
          { name: "Java", icon: "java" },
          { name: "Python", icon: "python" },
          { name: "TypeScript", icon: "typescript" },
          { name: "SQL", icon: "sql" },
        ],
      },
      {
        path: "stack/working/languages",
        items: [
          { name: "Rust", icon: "rust" },
          { name: "C++", icon: "cplusplus" },
          { name: "JavaScript", icon: "javascript" },
        ],
      },
      {
        path: "stack/working/frameworks",
        items: [
          { name: "Spring Boot", icon: "springboot" },
          { name: "FastAPI", icon: "fastapi" },
          { name: "React", icon: "react" },
          { name: "gRPC", icon: "grpc" },
          { name: "WebSocket", icon: "websocket" },
          { name: "WebRTC", icon: "webrtc" },
        ],
      },
    ],
  },
  {
    comment: "Working knowledge",
    groups: [
      {
        path: "stack/working/data",
        items: [
          { name: "Kafka", icon: "kafka" },
          { name: "Redis", icon: "redis" },
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "SQLite", icon: "sqlite" },
          { name: "MinIO", icon: "minio" },
        ],
      },
      {
        path: "stack/working/infrastructure",
        items: [
          { name: "FFmpeg", icon: "ffmpeg" },
          {
            name: "AWS",
            icon: "aws",
            full: "AWS (Lambda, EventBridge, SSM, CDK)",
          },
          { name: "Docker", icon: "docker" },
          { name: "Linux", icon: "linux" },
          { name: "Git", icon: "git" },
          { name: "Prometheus", icon: "prometheus" },
          { name: "Grafana", icon: "grafana" },
          { name: "Ollama", icon: "ollama" },
          { name: "Vercel", icon: "vercel" },
        ],
      },
    ],
  },
];

function StackIcon({ id }: { id: string }) {
  return (
    <svg className="stack-icon" aria-hidden="true" viewBox="0 0 24 24">
      <use href={`/stack-icons.svg#i-${id}`} />
    </svg>
  );
}

function StackGroupBlock({ group }: { group: StackGroup }) {
  return (
    <section className="stack-group">
      <h2 className="stack-folder">
        {group.path.split("/").join("/\u200B")}/
      </h2>
      <ul className="stack-files">
        {group.items.map((item, index) => (
          <li
            key={item.name}
            className={group.daily ? "stack-file stack-file-daily" : "stack-file"}
          >
            <span className="stack-branch" aria-hidden="true">
              {index === group.items.length - 1 ? "└─" : "├─"}
            </span>
            <StackIcon id={item.icon} />
            <span className="stack-name" title={item.full}>
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Skills() {
  return (
    <div className="stack">
      {COLUMNS.map((column) => (
        <div className="stack-col" key={column.comment}>
          <p className="stack-comment">{column.comment}</p>
          {column.groups.map((group) => (
            <StackGroupBlock key={group.path} group={group} />
          ))}
        </div>
      ))}
    </div>
  );
}
