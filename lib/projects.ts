export type ProjectCategory = "Systems" | "AI" | "Real-time";

export type Project = {
  year: string;
  kicker: string;
  title: string;
  desc: string;
  brief?: string;
  image?: string;
  featured?: boolean;
  tags: string[];
  href?: string;
  live?: string;
  category: ProjectCategory;
  accent: string;
  detail: {
    problem: string;
    architecture: string[];
    decisions: string[];
  };
};

export function projectSlug(project: Project) {
  return project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const PROJECTS: Project[] = [
  {
    year: "2026",
    kicker: "Agentic workspace",
    title: "Caper",
    desc: "Caper is a local, single-user agentic chat workspace built in Rust. It supports branching conversations, multiple agents, projects, sandboxes, and automations, with streaming responses and tool activity from OpenAI-compatible providers or a local OpenCode CLI.",
    image: "/projects/caper.svg",
    featured: true,
    tags: ["Rust", "WebAssembly", "SQLite", "AI agents"],
    href: "https://github.com/Zyrexam/Caper",
    category: "AI",
    accent: "#7A4BD6",
    detail: {
      problem:
        "A local AI workspace needs branching conversations, multiple agents, projects, and sandboxes without routing the workspace through a hosted account system.",
      architecture: [
        "A Rust-to-WebAssembly frontend and a Rust server run in one process",
        "An embedded agent harness streams model responses and tool activity",
        "Conversations, projects, and sandboxes persist in SQLite under .caper/",
        "The server answers loopback connections only",
      ],
      decisions: [
        "One user and no accounts, so state stays in local SQLite",
        "The frontend compiles to WebAssembly so the UI and server share one Rust toolchain",
        "OpenAI-compatible endpoints and the local OpenCode CLI share one model layer",
      ],
    },
  },
  {
    year: "2026",
    kicker: "Exchange engine",
    title: "Bourse",
    desc: "Bourse is a self-contained exchange in Go. A signed REST gateway sends orders to a matching engine over gRPC; a write-ahead journal feeds Kafka, a double-entry ledger books trades in Postgres, and market data streams over WebSocket.",
    image: "/projects/bourse.svg",
    featured: true,
    tags: ["Go", "gRPC", "Kafka", "PostgreSQL", "WebSocket"],
    href: "https://github.com/Zyrexam/Bourse",
    category: "Systems",
    accent: "#B45309",
    detail: {
      problem:
        "Orders, trades, balances, and market data have to agree after crashes and replays, without charging an account twice.",
      architecture: [
        "The gateway verifies signed requests, checks funds, and places a hold",
        "The engine journals every input before matching it against a symbol's book",
        "A publisher replays the journal into Kafka without writing twice",
        "The ledger books trades in Postgres as double-entry transactions, and market data serves depth, trades, and candles",
      ],
      decisions: [
        "The journal is the source of truth and the outbox, so replay cannot duplicate events",
        "Money is integer cents everywhere, never floats",
        "One goroutine owns each symbol, keeping matching single-threaded",
      ],
    },
  },
  {
    year: "2026",
    kicker: "Video pipeline",
    title: "VideoScale",
    desc: "VideoScale turns a large video upload into a trackable background job. Spring Boot stores the original, Kafka hands the job to a worker, and FFmpeg creates multiple renditions while the client follows progress by job ID.",
    image: "/projects/videoscale.svg",
    featured: true,
    tags: ["Java", "Spring Boot", "Kafka", "FFmpeg", "MinIO", "PostgreSQL"],
    href: "https://github.com/Zyrexam/VideoScale",
    category: "Systems",
    accent: "#0F766E",
    detail: {
      problem:
        "A large upload cannot finish inside one request. The work has to become a background job the client can follow.",
      architecture: [
        "Spring Boot stores the original in MinIO and writes a pending job to PostgreSQL",
        "Kafka carries the job to a worker that runs FFmpeg",
        "Renditions are written back to MinIO and the job is marked complete",
        "The client polls the API by job ID to follow each stage",
      ],
      decisions: [
        "Kafka separates upload from transcode, so the API stays responsive",
        "Job state lives in PostgreSQL so progress survives restarts",
        "MinIO keeps originals and outputs behind one storage layer",
      ],
    },
  },
  {
    year: "2026",
    kicker: "Durable workflows",
    title: "Workflow-Engine",
    desc: "Workflow-Engine runs multi-step Go workflows in a defined order and saves each step to SQLite as it progresses. When a step fails, it retries with exponential backoff; if the process stops, resume continues from the first unfinished step without repeating completed work.",
    image: "/projects/workflow-engine.svg",
    featured: true,
    tags: ["Go", "SQLite", "Retries", "Crash recovery"],
    href: "https://github.com/Zyrexam/Workflow-Engine",
    category: "Systems",
    accent: "#3452A0",
    detail: {
      problem:
        "Multi-step jobs need to survive failures and restarts without repeating work that already completed.",
      architecture: [
        "A CLI resolves a named workflow into ordered Go steps",
        "Each step result is written to SQLite as it completes",
        "Failures retry with exponential backoff",
        "Resume continues from the first unfinished step",
      ],
      decisions: [
        "SQLite keeps run and step state local and durable",
        "Backoff avoids hammering a dependency that is already failing",
        "Results are persisted before the next step begins",
      ],
    },
  },
  {
    year: "2026",
    kicker: "Payments",
    title: "Payment Idempotency Proxy",
    desc: "A FastAPI proxy between an application and a payment provider, so one Idempotency-Key produces exactly one charge even under concurrent retries. Redis holds the response cache and distributed locks; Postgres keeps the audit trail.",
    brief: "FastAPI proxy enforcing single-charge idempotency with Redis locks and a Postgres audit trail.",
    tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Prometheus"],
    href: "https://github.com/Zyrexam/payment-idempotency-proxy",
    category: "Systems",
    accent: "#B42318",
    detail: {
      problem:
        "Retries and double-clicks can charge a customer twice because payment providers are not idempotent by default.",
      architecture: [
        "The proxy validates the UUID v4 Idempotency-Key and checks Redis for a stored response",
        "A miss checks Postgres, then acquires a Redis SET NX lock",
        "The payment runs once; the response is cached and the lock is released",
        "Postgres records every request state and Prometheus exports the metrics",
      ],
      decisions: [
        "Locks and cached responses both live in Redis, with a Lua script for atomic release",
        "Request body hashing catches a key reused with a different payload",
        "The audit trail stays in Postgres after the cache expires",
      ],
    },
  },
  {
    year: "2026",
    kicker: "CDN simulator",
    title: "EdgeCraft CDN",
    desc: "EdgeCraft is a C++ CDN simulator with LRU and TTL caches, consistent-hashing and geographic routing, Zipfian workloads, cache invalidation, and hit and latency metrics across edge servers.",
    brief: "C++ CDN simulator comparing LRU/TTL eviction and consistent-hashing routing under Zipfian traffic.",
    tags: ["C++", "LRU", "TTL", "Consistent hashing", "CDN"],
    href: "https://github.com/Zyrexam/EdgeCraft-CDN",
    category: "Systems",
    accent: "#4B5EA8",
    detail: {
      problem:
        "Edge routing and cache behavior are hard to reason about before they run in production.",
      architecture: [
        "Requests are generated with a Zipfian distribution across edge nodes",
        "Consistent hashing and geographic routing choose an edge",
        "LRU and TTL policies decide what each node evicts",
        "A miss falls back to the origin and records latency",
      ],
      decisions: [
        "Eviction policies can be compared in the same simulation",
        "Consistent hashing limits key movement when nodes change",
      ],
    },
  },
  {
    year: "2026",
    kicker: "Real-time app",
    title: "Summon",
    desc: "Private rooms for end-to-end encrypted chat, video calls, and an on-demand AI assistant.",
    tags: ["TypeScript", "WebRTC", "AES-GCM", "AI"],
    href: "https://github.com/Zyrexam/Summon",
    category: "Real-time",
    accent: "#A23D7D",
    detail: {
      problem:
        "A private room needs chat, video, and an assistant without handing message content to the server.",
      architecture: [
        "WebRTC carries peer video between room members",
        "Messages are encrypted in the client with AES-GCM",
        "An AI assistant is available on demand inside the room",
      ],
      decisions: [
        "Encryption sits at the message layer, not the transport",
        "The assistant is opt-in per room rather than always listening",
      ],
    },
  },
];
