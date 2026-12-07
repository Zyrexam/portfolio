export type ProjectCategory = "Systems" | "AI" | "Real-time";

export type Project = {
  year: string;
  role: string;
  kicker: string;
  title: string;
  desc: string;
  brief?: string;
  image: string;
  featured?: boolean;
  tags: string[];
  href?: string;
  live?: string;
  result?: string;
  category: ProjectCategory;
  accent: string;
  detail: {
    tagline: string;
    problem: string;
    architecture: string[];
    decisions: string[];
    limits?: string[];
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
    role: "Personal project",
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
      tagline:
        "A local agent workspace for branching conversations, multiple agents, projects, and sandboxes.",
      problem:
        "Hosted agent tools route every conversation, project, and tool call through an account and a remote workspace. Caper keeps the workspace on one machine: one user, no login, and a server that disconnects every non-loopback peer. The model provider is the only outbound dependency.",
      architecture: [
        "One Rust process serves the WebAssembly frontend, the API, and the embedded agent harness.",
        "The vendored agent runtime streams model responses and tool activity into the active session.",
        "Conversations branch into tabs and keep their history; agents can be shared across sessions or scoped to one.",
        "Projects, worktrees, sandboxes, and automations live in SQLite under .caper/.",
        "Provider and model configuration lives in ~/.config/agl/config.yaml; OpenAI-compatible endpoints and a detected opencode CLI share one model layer.",
        "Existing .angela/ projects are migrated automatically when Caper starts.",
      ],
      decisions: [
        "One user and no accounts. Authentication would add a remote identity layer the workspace does not need, so state stays in local SQLite.",
        "The frontend compiles to WebAssembly so the UI and server share one Rust toolchain and one set of contracts.",
        "The server binds 0.0.0.0 but disconnects non-loopback peers, keeping the workspace reachable from the machine only.",
        "The agent harness is vendored rather than fetched at runtime, so a local build has no service dependency beyond the model provider.",
      ],
      limits: [
        "Single-user and local-only by design; there is no multi-user or remote access mode.",
        "A hosted OpenAI-compatible provider still receives the prompts and tool context it is asked to process.",
        "Conversation data lives in one SQLite file under .caper/, so the workspace is only as durable as that file.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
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
      tagline:
        "A self-contained exchange with a journaled matching engine, a Kafka event stream, a double-entry ledger, and live market data.",
      problem:
        "Orders, trades, balances, and market data have to agree after crashes and replays. A retried order must not become a second trade, and a replayed event must not book twice. Bourse makes the journal the source of truth and rebuilds every downstream view from it.",
      architecture: [
        "The gateway verifies a signed request, checks available funds, and places a hold before anything reaches the engine.",
        "The engine writes every input to a write-ahead journal, synced to disk, before it touches a symbol's book.",
        "One goroutine owns each symbol, matches the order, and emits numbered events with no gaps.",
        "A publisher follows the journal and sends Execution and Deposit events to Kafka; the journal is the outbox, so replay cannot duplicate events.",
        "The ledger consumes Kafka, books each trade as a double-entry transaction in Postgres, and releases the hold.",
        "Market data consumes the same stream and serves book depth, trades, and one-minute candles over WebSocket and HTTP.",
        "The engine can snapshot, restart, replay, and restore from a checksummed backup; engine check and journal verify the records.",
      ],
      decisions: [
        "The journal is both the source of truth and the outbox. Downstream services can rebuild from it, and Kafka is never written twice.",
        "Money is integer cents everywhere. Prices are decimal strings at the API edge and integer counts inside; no floats in the money path.",
        "One goroutine per symbol keeps matching single-threaded, so a book needs no locks around its own state.",
        "The engine runs standalone without Postgres or Kafka, so the matching path can be tested without the rest of the stack.",
        "Admin ports are separate from public ports for health, metrics, and pprof.",
      ],
      limits: [
        "Matching runs in one engine process; a symbol is not sharded across nodes.",
        "The ledger and market data depend on Kafka and Postgres; only the engine is standalone.",
        "The deploy stack is local Docker Compose, not a hosted exchange.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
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
      tagline:
        "A background video pipeline: upload, queue, transcode, and follow the job by ID.",
      problem:
        "A large upload cannot finish inside one HTTP request, and a transcoder is slow enough to outlive the request that started it. VideoScale turns the upload into a persisted job, hands it to a worker over Kafka, and reports progress by job ID while the original request returns.",
      architecture: [
        "The Spring Boot API stores the original in MinIO and writes a PENDING row to Postgres.",
        "The API publishes the job to video-processing-topic and returns a job ID.",
        "A worker consumes one record per poll, marks the job PROCESSING, downloads the original, and runs FFmpeg.",
        "FFmpeg produces 720p and 360p renditions, which the worker uploads to processed/<jobId>/ in MinIO.",
        "The worker marks the job COMPLETED and acknowledges the Kafka record manually for at-least-once delivery.",
        "The Next.js frontend polls GET /api/videos/status/{jobId} and follows the state changes.",
        "Prometheus scrapes the API and worker; the consumer's max poll interval is set above the slowest transcode so a long job is not evicted mid-flight.",
      ],
      decisions: [
        "Kafka separates upload from transcode, so the API request only stores the file and writes the job.",
        "Job state lives in Postgres, so progress survives worker restarts and the client can still ask by ID.",
        "The consumer takes one record per poll and allows a 30-minute poll interval, so a long transcode is not rebalanced mid-job.",
        "MinIO holds both originals and outputs behind one storage layer.",
        "Manual acknowledgment accepts at-least-once processing; a redelivered job must be safe to retry.",
      ],
      limits: [
        "The UI polls; there is no push stream for job progress.",
        "A redelivered Kafka record can run the transcode again; the pipeline is at-least-once, not exactly-once.",
        "The worker shells out to FFmpeg, so the host needs FFmpeg with libx264 on PATH.",
        "Uploads default to 50MB, and the Next.js dev proxy truncates bodies over 10MB, so the UI calls the backend directly.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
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
      tagline:
        "A single-process durable workflow engine that resumes unfinished runs from SQLite.",
      problem:
        "A multi-step job that crashes halfway must not repeat completed work or lose its place. Workflow-Engine persists every transition to SQLite, retries failed steps with backoff, and resumes from the first unfinished step after a restart.",
      architecture: [
        "The CLI resolves a named workflow into an ordered list of Go functions; each step can emit a JSON-serializable output that later steps receive.",
        "Every run and step transition is written to SQLite: status, attempts, timestamps, last error, and output.",
        "Failures retry with exponential backoff (1s * 2^(n-1), cap 30s, full jitter), with retryable and permanent error classes.",
        "Per-step, per-workflow, and overall timeouts use the tightest budget; a resumed run keeps the remaining budget from its original start.",
        "Leases and a claim_version CAS serialize resume claimants; a killed process's lease is reclaimable when its owner PID is gone.",
        "Resume skips completed steps, resets the rest, restores outputs, and verifies the workflow name, version, and shape.",
        "Saga compensation runs steps in reverse order; the event log and DLQ record what happened.",
      ],
      decisions: [
        "SQLite in WAL mode with a single connection keeps the engine dependency-free and the state local; the driver is pure Go, so no CGO.",
        "At-least-once execution instead of exactly-once: steps must be idempotent, and the engine persists enough state to resume rather than guess.",
        "Completed is the only state skipped on resume; failed, running, and waiting runs can be reclaimed.",
        "The engine stays single-process, with no remote workers, queues, or leader election; concurrency within and across processes sharing the file is handled by SQLite.",
        "Workflow shape and version are checked before resume so a changed definition cannot silently run against old state.",
      ],
      limits: [
        "At-least-once, not exactly-once; steps must be idempotent.",
        "Single-process engine; there are no remote workers, cron, UI, or multi-tenancy.",
        "All state is one SQLite file; there is no built-in replication.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "Payments",
    title: "Payment Idempotency Proxy",
    desc: "A FastAPI proxy between an application and a payment provider, so one Idempotency-Key produces exactly one charge even under concurrent retries. Redis holds the response cache and distributed locks; Postgres keeps the audit trail.",
    brief: "FastAPI proxy enforcing single-charge idempotency with Redis locks and a Postgres audit trail.",
    image: "/projects/payment-idempotency.svg",
    tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Prometheus"],
    href: "https://github.com/Zyrexam/payment-idempotency-proxy",
    category: "Systems",
    accent: "#B42318",
    result:
      "The test suite fires 10 concurrent requests with one Idempotency-Key and asserts exactly one transaction.",
    detail: {
      tagline: "A FastAPI proxy that turns one Idempotency-Key into one charge.",
      problem:
        "Payment providers are not idempotent by default. A timeout after the charge succeeds, followed by a retry, can charge the customer twice. The proxy has to make duplicate requests return the first result without letting two concurrent requests both reach the provider.",
      architecture: [
        "The client sends a UUID v4 Idempotency-Key; the proxy validates it and checks Redis for a cached response.",
        "On a cache miss, it checks Postgres for an existing record; a completed record returns the stored response, and a processing record returns 409.",
        "A new request acquires a Redis SET NX lock, creates a PROCESSING row in Postgres, and re-checks inside the lock.",
        "The payment provider runs once; the response is cached in Redis with a TTL, the Postgres row is marked completed, and the lock is released with a Lua script that checks ownership.",
        "A SHA-256 hash of the request body is stored with the key; reusing the key with a different body returns 409.",
        "Prometheus exports cache, lock, payment, and latency metrics; Grafana visualizes them.",
      ],
      decisions: [
        "Redis is the fast path and the lock, but Postgres is the durable source of truth; if Redis restarts, requests fall back to the database and in-flight work returns 409 instead of charging again.",
        "The lock release is a Lua script that compares the stored lock value before deleting, closing the GET/DELETE race.",
        "The body hash makes the key a promise about the operation, not just a duplicate marker.",
        "The audit trail stays in Postgres after the Redis cache expires.",
        "The PROCESSING row is written before the provider call, so a concurrent duplicate sees it and gets 409 instead of a second charge.",
      ],
      limits: [
        "If a worker crashes after creating a PROCESSING row but before completing, the row stays PROCESSING and later requests for that key get 409 until manual cleanup. The stale-record sweeper is not built.",
        "The repository uses a mock payment provider; it is not wired to a live payment account.",
        "Redis is a required fast path; when it is down, every request hits Postgres and latency rises.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "CDN simulator",
    title: "EdgeCraft CDN",
    desc: "EdgeCraft is a C++ CDN simulator with LRU and TTL caches, consistent-hashing and geographic routing, Zipfian workloads, cache invalidation, and hit and latency metrics across edge servers.",
    brief: "C++ CDN simulator comparing LRU/TTL eviction and consistent-hashing routing under Zipfian traffic.",
    image: "/projects/edgecraft.svg",
    tags: ["C++", "LRU", "TTL", "Consistent hashing", "CDN"],
    href: "https://github.com/Zyrexam/EdgeCraft-CDN",
    category: "Systems",
    accent: "#4B5EA8",
    detail: {
      tagline:
        "A C++ CDN simulator for comparing routing, eviction, and cache behavior under Zipfian traffic.",
      problem:
        "CDN routing and cache behavior are hard to reason about before they run in production. EdgeCraft models the whole path — client, router, edge caches, origin, storage — so routing strategies and eviction policies can be compared under the same reproducible workload.",
      architecture: [
        "A Zipfian workload generator produces requests from a fixed seed, so runs are reproducible.",
        "The router chooses an edge with round-robin, least cache occupancy, geographic latency, or consistent hashing with virtual nodes.",
        "Each edge runs an LRU cache with O(1) get/put (doubly linked list + hash map) and TTL via steady_clock.",
        "A miss falls through to the origin, which stores the object and returns it; origin updates and deletes purge the router's edges.",
        "Metrics record hits, misses, hit ratio, origin fetches, origin offload, and per-edge stats; latency reports p50/p95/p99.",
        "The default simulation uses 3 edges (Mumbai, Delhi, New York), 1,000 files, 100,000 requests, Zipf alpha 1.2, and seed 42.",
      ],
      decisions: [
        "The router holds pointers to edges, not copies, so metrics and caches stay with the servers being measured.",
        "Consistent hashing with virtual nodes keeps the same key on the same edge and limits key movement when the edge set changes.",
        "LRU and TTL are separate policies, so an entry can be evicted by capacity or age.",
        "The workload, cache size, TTL, routing strategy, request count, and seed are configurable, because a hit rate without those parameters is not comparable.",
        "A forward declaration breaks the Router/OriginServer circular dependency without merging the two classes.",
      ],
      limits: [
        "It is a simulator, not a network service; there is no HTTP server, real origin, or distributed deployment yet.",
        "The baseline ~99% hit rate is specific to the default 1,000-file, 3-edge, Zipf 1.2 workload and seed 42; it is not a general CDN result.",
        "Phases 6 and 7 of the roadmap (experimental comparisons, HTTP server, Postgres origin, multi-threading) are planned, not built.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "Real-time app",
    title: "Summon",
    desc: "Private rooms for end-to-end encrypted chat, video calls, and an on-demand AI assistant.",
    image: "/projects/summon.svg",
    tags: ["TypeScript", "WebRTC", "AES-GCM", "AI"],
    href: "https://github.com/Zyrexam/Summon",
    category: "Real-time",
    accent: "#A23D7D",
    detail: {
      tagline:
        "Private rooms with end-to-end encrypted chat, mesh video, and an on-demand AI assistant.",
      problem:
        "A private room needs chat, video, and an assistant without handing message content to the server. Summon keeps plaintext in the browser: the relay sees ciphertext, WebRTC carries video peer-to-peer, and the assistant answers only when a member summons it.",
      architecture: [
        "A host creates a room and admits each visitor by link; the relay authenticates sessions and brokers WebRTC signaling.",
        "Chat messages are encrypted in the browser with AES-256-GCM, bound to sessionId | msgId | senderId, so a ciphertext cannot be replayed as another message.",
        "WebRTC mesh carries video for up to 6 peers by default; the relay only handles signaling and session state.",
        "@ai sends a question to the assistant on demand; the assistant is never a room member and cannot be addressed directly.",
        "The relay stores ciphertext and session metadata in Postgres; plaintext never leaves the browsers.",
        "Session reports record who spoke and when, metadata only, and drop two hours after the call.",
        "Sessions and chat survive reloads and relay restarts; the room key stays with the members.",
      ],
      decisions: [
        "Encryption sits at the message layer, not the transport, so the relay can store and forward ciphertext without holding the room key.",
        "The assistant is opt-in per message (@ai) rather than always listening, which keeps it out of the room membership and the conversation until summoned.",
        "Postgres holds users, sessions, membership, and ciphertext; the relay keeps live sessions in memory with a Postgres backup.",
        "The relay runs on a long-lived WebSocket host rather than Vercel, because two peers in one room must land on the same instance.",
        "One shared room key keeps the model simple; the trade-off is no forward secrecy.",
      ],
      limits: [
        "Up to 6 peers by default (configurable 2–32); a full mesh is CPU-bound.",
        "One device per member; a new login evicts the old one.",
        "One shared room key, no forward secrecy, and leaving a room does not revoke the key.",
        "@ai is capped at 5 calls per member per minute and 60 per day, with questions under 500 characters.",
      ],
    },
  },
];
