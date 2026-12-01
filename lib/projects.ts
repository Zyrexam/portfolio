export type ProjectCategory = "Systems" | "AI" | "Real-time";

export type Project = {
  n: string;
  year: string;
  kicker: string;
  title: string;
  desc: string;
  tags: string[];
  flow: string[];
  href?: string;
  live?: string;
  home?: boolean;
  featured?: boolean;
  category: ProjectCategory;
  detail: {
    problem: string;
    architecture: string[];
    decisions: string[];
  };
};

export const PROJECTS: Project[] = [
  {
    n: "01",
    year: "2026",
    kicker: "Video processing",
    title: "VideoScale",
    desc: "VideoScale turns a large video upload into a trackable background job. The API stores the original and records the job, Kafka hands it to a worker, and FFmpeg creates multiple renditions. Each stage updates the job status, so the client can follow progress through completion.",
    tags: ["Spring Boot", "Kafka", "FFmpeg", "MinIO", "PostgreSQL"],
    flow: ["Upload", "Kafka", "FFmpeg", "MinIO"],
    href: "https://github.com/Zyrexam/VideoScale",
    home: true,
    featured: true,
    category: "Systems",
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
    n: "02",
    year: "2026",
    kicker: "Workflow orchestration",
    title: "Workflow-Engine",
    desc: "Workflow-Engine runs multi-step Go workflows in a defined order and saves each step to SQLite as it progresses. When a step fails, it retries with exponential backoff; if the process stops, resume continues from the first unfinished step without repeating completed work.",
    tags: ["Go", "SQLite", "Retries", "Crash recovery"],
    flow: ["Workflow", "Steps", "SQLite", "Resume"],
    href: "https://github.com/Zyrexam/Workflow-Engine",
    home: true,
    featured: true,
    category: "Systems",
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
    n: "03",
    year: "2026",
    kicker: "Real-time app",
    title: "Summon",
    desc: "Private rooms for end-to-end encrypted chat, video calls, and an on-demand AI assistant.",
    tags: ["TypeScript", "WebRTC", "AES-GCM", "AI"],
    flow: ["Room", "WebRTC", "AES-GCM", "Assistant"],
    href: "https://github.com/Zyrexam/Summon",
    home: true,
    category: "Real-time",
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
  {
    n: "04",
    year: "2026",
    kicker: "Backend system",
    title: "URL Shortener",
    desc: "Create compact links and redirect quickly with IDs backed by PostgreSQL and Redis caching.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    flow: ["Request", "Redis", "Postgres"],
    href: "https://github.com/Zyrexam/Url-Shortner",
    home: true,
    category: "Systems",
    detail: {
      problem: "Short links have to redirect fast while the ID generation stays compact and durable.",
      architecture: [
        "FastAPI issues compact IDs backed by PostgreSQL",
        "Redis caches hot redirects in front of the database",
        "A miss falls through to PostgreSQL and repopulates the cache",
      ],
      decisions: [
        "Redis absorbs repeat redirect traffic",
        "PostgreSQL remains the source of truth for every mapping",
      ],
    },
  },
  {
    n: "05",
    year: "2026",
    kicker: "Backend system",
    title: "Token-Bucket-Rate-Limiter",
    desc: "Apply per-client and per-endpoint request limits with Redis-backed token buckets.",
    tags: ["Java", "Spring Boot", "Redis", "Lua"],
    flow: ["Request", "Bucket", "Lua"],
    href: "https://github.com/Zyrexam/Token-Bucket-Rate-Limiter",
    home: true,
    category: "Systems",
    detail: {
      problem: "Per-client and per-endpoint limits have to stay correct when requests arrive together.",
      architecture: [
        "Spring Boot intercepts requests before they reach handlers",
        "Redis holds a token bucket for each client and endpoint",
        "Lua performs the check and decrement as one atomic step",
      ],
      decisions: [
        "Lua keeps check-and-decrement free of races",
        "Buckets are scoped per client and per endpoint",
      ],
    },
  },
  {
    n: "06",
    year: "2026",
    kicker: "AI infrastructure",
    title: "TTS-Proxy",
    desc: "A Go proxy that streams text-to-speech audio and reuses cached responses.",
    tags: ["Go", "gRPC", "Redis", "Streaming"],
    flow: ["Text", "gRPC", "Stream", "Redis"],
    href: "https://github.com/Zyrexam/TTS-Proxy",
    home: true,
    category: "AI",
    detail: {
      problem: "Text-to-speech calls are slow, and repeating the same request wastes both time and quota.",
      architecture: [
        "A Go proxy accepts text requests from callers",
        "gRPC reaches the text-to-speech backend",
        "Audio streams back to the caller while responses are cached in Redis",
      ],
      decisions: [
        "Streaming starts playback before the full clip exists",
        "Cached responses skip the upstream call on repeats",
      ],
    },
  },
  {
    n: "07",
    year: "2026",
    kicker: "AI retrieval",
    title: "Enterprise RAG Pipeline",
    desc: "Search complex PDFs and generate answers grounded in cited source passages.",
    tags: ["Python", "RAG", "BM25", "Vector Search"],
    flow: ["PDFs", "Index", "Retrieve", "Answer"],
    href: "https://github.com/Zyrexam/enterprise-rag-pipeline",
    home: true,
    category: "AI",
    detail: {
      problem: "Answers over complex PDFs are only useful when they point back to the passage they came from.",
      architecture: [
        "Documents are split and indexed for retrieval",
        "BM25 and vector search return candidate passages",
        "The model answers using the retrieved passages and cites them",
      ],
      decisions: [
        "Hybrid retrieval pairs keyword and semantic search",
        "Every answer carries citations back to the source",
      ],
    },
  },
  {
    n: "08",
    year: "2026",
    kicker: "Knowledge tool",
    title: "Sourcebook",
    desc: "Ask questions across a focused source collection and get retrieval-backed answers.",
    tags: ["Python", "RAG", "LLMs", "Streamlit"],
    flow: ["Sources", "Chunks", "Retrieve", "Answer"],
    href: "https://github.com/Zyrexam/Sourcebook",
    home: true,
    category: "AI",
    detail: {
      problem: "A focused source collection should be queryable without standing up a full retrieval stack.",
      architecture: [
        "Sources are chunked and embedded",
        "Retrieval selects passages for each question",
        "Streamlit provides the question-and-answer interface",
      ],
      decisions: [
        "Retrieval runs before generation to keep answers grounded",
        "The interface stays in Streamlit to keep the tool small",
      ],
    },
  },
  {
    n: "09",
    year: "2026",
    kicker: "Blockchain research",
    title: "Activity-Adjusted Stake Consensus",
    desc: "Explore an activity-adjusted consensus protocol and how it behaves as validators join or leave.",
    tags: ["Python", "Blockchain", "Consensus", "Node Churn"],
    flow: ["Validators", "Activity", "Churn"],
    href: "https://github.com/Zyrexam/AASC---Activity-Adjusted-Stake-Consensus",
    home: true,
    category: "Systems",
    detail: {
      problem: "Consensus weight based only on stake ignores whether a validator is actually doing work.",
      architecture: [
        "A Python simulation models validators joining and leaving",
        "Activity-adjusted stake sets each validator's influence",
        "Churn scenarios measure how the protocol holds up",
      ],
      decisions: [
        "Simulation explores churn without a live network",
        "Activity is part of the weighting formula alongside stake",
      ],
    },
  },
  {
    n: "10",
    year: "2026",
    kicker: "Systems simulation",
    title: "EdgeCraft CDN",
    desc: "Simulate edge routing, cache eviction, origin fallback, and request latency in C++.",
    tags: ["C++", "Caching", "LRU", "TTL", "CDN"],
    flow: ["Request", "Edge", "Evict", "Origin"],
    href: "https://github.com/Zyrexam/EdgeCraft-CDN",
    home: true,
    category: "Systems",
    detail: {
      problem: "Edge routing and cache behavior are hard to reason about before they run in production.",
      architecture: [
        "A C++ simulation models requests across edge nodes",
        "LRU and TTL policies decide what each node evicts",
        "A miss falls back to the origin and records latency",
      ],
      decisions: [
        "Eviction policies can be compared in the same simulation",
        "Origin fallback keeps cache misses correct",
      ],
    },
  },
  {
    n: "11",
    year: "2026",
    kicker: "Serverless automation",
    title: "Serverless Twitter Bot",
    desc: "A scheduled AWS workflow that creates developer posts and code images automatically.",
    tags: ["TypeScript", "AWS CDK", "Lambda", "EventBridge", "OpenAI"],
    flow: ["Schedule", "Lambda", "Post", "Image"],
    href: "https://github.com/Zyrexam/serverless-twitter-bot",
    home: true,
    category: "AI",
    detail: {
      problem: "A posting bot should run on a schedule without paying for a server that mostly sits idle.",
      architecture: [
        "EventBridge triggers a Lambda on a schedule",
        "The Lambda generates the post and a code image",
        "AWS CDK provisions the stack",
      ],
      decisions: [
        "A scheduled Lambda replaces an always-on process",
        "Infrastructure is defined in CDK so it can be recreated",
      ],
    },
  },
];
