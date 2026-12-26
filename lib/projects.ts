export type ProjectCategory = "Systems" | "AI" | "Real-time";

export type Project = {
  year: string;
  role: string;
  kicker: string;
  title: string;
  brief?: string;
  image: string;
  featured?: boolean;
  tags: string[];
  href?: string;
  result?: string;
  category: ProjectCategory;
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

/** The subset of a project the card UI needs, so the client bundle stays small. */
export type ProjectCardData = {
  slug: string;
  title: string;
  role: string;
  category: ProjectCategory;
  kicker: string;
  summary: string;
  image: string;
  tags: string[];
  href?: string;
};

export function projectCardData(project: Project): ProjectCardData {
  return {
    slug: projectSlug(project),
    title: project.title,
    role: project.role,
    category: project.category,
    kicker: project.kicker,
    summary: project.brief ?? project.detail.tagline,
    image: project.image,
    tags: project.tags,
    href: project.href,
  };
}

export const PROJECTS: Project[] = [
  {
    year: "2026",
    role: "Personal project",
    kicker: "Terminal coding agent",
    title: "Caper",
    image: "/projects/caper.svg",
    featured: true,
    tags: ["TypeScript", "React", "Ink", "SSE", "Node.js"],
    href: "https://github.com/Zyrexam/Caper",
    category: "AI",
    detail: {
      tagline:
        "A terminal coding agent with its own provider, auth, session, and tool layers.",
      problem:
        "Coding agents usually hand their loop, provider calls, and session state to a hosted service. Caper owns those layers in one TypeScript CLI: providers speak the APIs directly over SSE, auth and sessions live under ~/.caper/agent/, and every tool call passes a permission or plan gate before it runs.",
      architecture: [
        "A TypeScript CLI on Node.js renders a full-screen Ink/React terminal UI, with a non-TTY fallback for piping.",
        "The provider registry ships Anthropic Messages, OpenAI, OpenRouter, and Ollama, merged with models.json; streaming uses hand-written SSE over built-in fetch with no SDK.",
        "Auth resolves in order: CLI flag, auth.json, environment variable, then models.json; Anthropic uses OAuth PKCE with a local callback on port 53692.",
        "auth.json is written owner-only through a temp file and rename, guarded by a cross-process lock, and refreshed 60 seconds before expiry with a single in-flight refresh.",
        "Sessions are JSONL files under ~/.caper/agent/sessions/--<cwd>--/ with id/parentId entries; a leaf-to-root projection rebuilds the conversation and ignores a half-written last line.",
        "The agent loop streams a reply, collects tool calls, checks plan mode and the permission policy, runs read, write, edit, or bash, appends results, and repeats.",
        "Permissions prompt once, always, or deny with the action, resources, and message; non-TTY defaults to deny, and bash on Windows runs through cmd /d /s /c with verbatim arguments.",
        "Slash commands cover /model, /provider, /login, /permissions, /compact, /resume, /theme, and /status; skills load on demand from .agents/skills and project rules from AGENTS.md.",
      ],
      decisions: [
        "Own the harness instead of wrapping a client SDK: every provider is one file plus a registry line, and the loop only knows one provider contract.",
        "Store sessions as an append-only JSONL tree so any leaf projects the full conversation and an interrupted write does not corrupt the session.",
        "Keep credentials in a 0600 file with atomic replace and a cross-process lock instead of adding a database or keychain dependency.",
        "Guard mutations at the tool boundary: plan mode is read-only and the permission gate runs before any mutating tool executes.",
        "No extra runtime dependencies for networking or auth; built-in fetch, node:http, node:fs, and node:crypto cover SSE, OAuth, and storage.",
      ],
      limits: [
        "Anthropic OAuth is implemented; OpenAI Codex sign-in is still a stub.",
        "The client ships read, write, edit, and bash tools, with no subagents or MCP servers.",
        "Skills load from local .agents/skills; there is no skills marketplace.",
        "Caper is a terminal CLI with no web UI or multi-user mode.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "Exchange engine",
    title: "Bourse",    image: "/projects/bourse.svg",
    tags: ["Go", "gRPC", "Kafka", "PostgreSQL", "WebSocket"],
    href: "https://github.com/Zyrexam/Bourse",
    category: "Systems",    detail: {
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
    title: "VideoScale",    image: "/projects/videoscale.svg",
    tags: ["Java", "Spring Boot", "Kafka", "FFmpeg", "MinIO", "PostgreSQL"],
    href: "https://github.com/Zyrexam/VideoScale",
    category: "Systems",    detail: {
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
    title: "Workflow-Engine",    image: "/projects/workflow-engine.svg",
    tags: ["Go", "SQLite", "Retries", "Crash recovery"],
    href: "https://github.com/Zyrexam/Workflow-Engine",
    category: "Systems",    detail: {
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
    title: "Payment Idempotency Proxy",    brief: "FastAPI proxy enforcing single-charge idempotency with Redis locks and a Postgres audit trail.",
    image: "/projects/payment-idempotency.svg",
    tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "Prometheus"],
    href: "https://github.com/Zyrexam/payment-idempotency-proxy",
    category: "Systems",    result:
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
    title: "EdgeCraft CDN",    brief: "C++ CDN simulator comparing LRU/TTL eviction and consistent-hashing routing under Zipfian traffic.",
    image: "/projects/edgecraft.svg",
    tags: ["C++", "LRU", "TTL", "Consistent hashing", "CDN"],
    href: "https://github.com/Zyrexam/EdgeCraft-CDN",
    category: "Systems",    detail: {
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
    title: "Summon",    image: "/projects/summon.svg",
    tags: ["TypeScript", "WebRTC", "AES-GCM", "AI"],
    href: "https://github.com/Zyrexam/Summon",
    category: "Real-time",    detail: {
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
  {
    year: "2026",
    role: "Personal project",
    kicker: "Browser file transfer",
    title: "PeerFleet",
    brief: "Direct browser-to-browser file transfer over encrypted WebRTC, with host-approved joins and SHA-256 verification.",
    image: "/projects/peerfleet.svg",
    featured: false,
    tags: ["Java", "Spring Boot", "WebRTC", "WebSocket", "JavaScript"],
    href: "https://github.com/Zyrexam/PeerFleet",
    category: "Real-time",
    result:
      "On loopback in headless Chromium, a 100 MiB file transferred end to end in 11.1 s (9.02 MiB/s including verification); 73 backend, 172 web unit, and 22 browser tests cover admission, integrity, and limits.",
    detail: {
      tagline:
        "Direct browser-to-browser file transfer over an encrypted WebRTC data channel.",
      problem:
        "Sending a large file between two devices usually means uploading it to a server or cloud drive first. PeerFleet pairs two browsers with a short-lived invite link, asks the host to approve the joining device, and streams the file over an encrypted WebRTC data channel while the signaling server relays only SDP and ICE, never file bytes.",
      architecture: [
        "A Java 21 Spring Boot server serves the Vite-built web app and exposes a JSON WebSocket at /ws for create, join, approve, decline, signal, and leave.",
        "Creating a session returns a 12-character session ID, an invite URL, and a ZXing QR code; a join creates a pending request that the host must approve before any signaling begins.",
        "The signaling server keeps sessions in memory, allows two peers, caps pending joins at four, and sweeps expired sessions every 30 seconds on a sliding 600-second TTL.",
        "Once approved, the browsers exchange SDP and ICE through the server and open an encrypted WebRTC data channel; ICE prefers a direct peer-to-peer path and falls back to TURN only when the network blocks it.",
        "The sender streams adaptive 64 to 256 KiB chunks, pauses above 4 MiB of bufferedAmount, and both sides hash incrementally with SHA-256 in a Web Worker.",
        "The receiver accepts an offer before any bytes move, counts the offered size, compares the digest on complete, and reports verified or failed; every failure path discards the partial file.",
        "If the File System Access API is available the receiver streams chunks into a chosen file; otherwise it assembles a Blob and offers a download.",
        "The server validates message shape and size, enforces same-origin WebSocket checks, sends security headers, and issues short-lived HMAC TURN credentials when TURN_SECRET is set.",
      ],
      decisions: [
        "Admission over invitation: possessing the invite only lets a device request to join; the host approval card is the real gate, and pending requests take no peer slot.",
        "Keep signaling blind to file content: the server relays SDP and ICE and never sees file bytes, file names, or hashes.",
        "Verify in transit with size and SHA-256 at the receiver instead of trusting the sender or the signaling server.",
        "No database or file storage: sessions live in memory and expire after ten minutes of inactivity.",
        "Adaptive chunk size from the SCTP maximum message size plus bufferedAmount backpressure keeps memory bounded on large files.",
      ],
      limits: [
        "The TURN relay path is not verified in this environment; only direct connections were tested.",
        "Mobile browsers are not tested against desktop; Chrome and Edge are the tested engines.",
        "No resume, multi-file queue, or group transfer; one transfer runs at a time.",
        "The receiver trusts the sender's digest, which proves integrity in transit, not sender identity; there is no out-of-band authentication.",
        "Sessions are in memory with no database, so they are lost on server restart.",
      ],
    },
  },  {
    year: "2026",
    role: "Personal project",
    kicker: "Retrieval + agents",
    title: "Fault-Tolerant RAG Engine",    brief: "Kafka ingestion, hybrid retrieval, and checkpointed agents that resume after a crash.",
    image: "/projects/rag-engine.svg",
    featured: true,
    tags: ["Python", "FastAPI", "Kafka", "PostgreSQL", "MinIO", "Docker"],
    href: "https://github.com/Zyrexam/fault-tolerant-rag-engine",
    category: "AI",    result:
      "On the project's evaluation corpus, hybrid retrieval plus rerank moved Recall@5 from 93.8% (vector only) to 100% and MRR from 0.803 to 0.840 (benchmarks/results/eval_retrieval_20261211_034354.json). A worker killed mid-batch replayed 3/3 runs to 234/234 chunks with 0 duplicate indexes.",
    detail: {
      tagline:
        "Crash-safe ingestion, hybrid retrieval, and agent runs that resume from the failed step.",
      problem:
        "Documents arrive as uploads, get chunked and embedded in a worker, and answers must cite what they used. A crash mid-batch must not leave half a document indexed or index the same chunk twice, and re-uploading identical content must not pay for embeddings again.",
      architecture: [
        "The FastAPI ingestion API hashes each upload: a completed SHA-256 match returns 200 DEDUPLICATED without writing to MinIO or emitting a Kafka event, and a pending one returns 202.",
        "Raw blobs go to MinIO and jobs go to rag.ingest.jobs with manual offset commits, so a crash replays work instead of losing it.",
        "The worker chunks at 512 tokens with 64 overlap, batches ONNX embeddings, and writes chunks in one Postgres transaction with ON CONFLICT (document_id, chunk_index) DO UPDATE.",
        "Chunks land in PostgreSQL 16 with pgvector HNSW for dense search and a GIN tsvector index for lexical search.",
        "Retrieval fuses top-20 dense and top-20 BM25 lists with Reciprocal Rank Fusion, then reranks with a cross-encoder to top-5.",
        "A four-step agent (decompose, retrieve, verify, synthesize) persists each step's JSON output in Postgres; POST /v1/agent/{run_id}/resume replays completed steps at zero LLM cost.",
        "Malformed documents retry three times with exponential backoff, then move to rag.ingest.dlq with the stack trace so one bad file cannot stall a partition.",
      ],
      decisions: [
        "Deduplicate at the edge with a content hash: identical uploads cost no embedding and no storage.",
        "The Kafka offset is committed only after the database transaction succeeds. Delivery is at-least-once, and the unique chunk key makes the write idempotent.",
        "Hybrid retrieval exists because vectors miss exact SKUs, error codes, and policy IDs. The benchmark showed rerank, not fusion, was the recall lever.",
        "Agent state lives in Postgres as step checkpoints, so resume replays saved outputs instead of re-running the model.",
      ],
      limits: [
        "Answer metrics are lexical heuristics on one small corpus, not human judgment; a manual audit found 5 of 51 answered questions and 5 of 10 tricky ones wrong.",
        "Thresholds were calibrated on 267 chunks and do not generalize by proof.",
        "CI skips the Ollama-dependent tests, and the Kafka producer stop path has no live test.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "Model bridge",
    title: "Codex-Bridge",    brief: "External models in Codex's picker through a loopback proxy.",
    image: "/projects/codex-bridge.svg",
    tags: ["TypeScript", "OpenAI-compatible", "Local proxy"],
    href: "https://github.com/Zyrexam/Codex-Bridge",
    category: "AI",    detail: {
      tagline:
        "External models in Codex's picker, through a loopback proxy with a local token.",
      problem:
        "Codex CLI only talks to its own provider set. Using another OpenAI-compatible model should not mean editing Codex's config by hand or exposing provider keys to the network.",
      architecture: [
        "A local proxy listens on 127.0.0.1, registers itself as a Codex model provider, and writes a managed block plus a model catalog into CODEX_HOME.",
        "Each configured model maps an alias to an upstream ID, base URL, API type (chat or responses), context window, vision flag, and reasoning efforts.",
        "The proxy translates between Codex's Responses-style traffic and the provider's API, buffering and validating tool arguments before Codex runs them.",
        "A desktop app and a CLI (init, sync, ui, start, stop, status) manage providers, keys, and sync; unsync restores the previous provider settings.",
      ],
      decisions: [
        "Loopback only, with a 32-byte local token on every request and cross-origin browser requests rejected.",
        "Provider keys are stored owner-only and never returned to the interface; logs keep model, status, and timing, not prompts or keys.",
        "Sync edits a managed block instead of replacing config.toml, so unrelated Codex settings survive.",
      ],
      limits: [
        "It is a Codex-focused adapter, not a complete Responses API implementation: hosted web search, file IDs, audio, video, computer use, and background jobs are not emulated for Chat Completions.",
        "Encrypted OpenAI reasoning cannot be converted to another provider's format.",
        "A configured context window does not raise the destination model's real limit.",
      ],
    },
  },
  {
    year: "2026",
    role: "Personal project",
    kicker: "Rate limiting",
    title: "Token-Bucket Rate Limiter",    brief: "Atomic token buckets in Redis with per-client and per-endpoint tiers.",
    image: "/projects/rate-limiter.svg",
    tags: ["Java", "Spring Boot", "Redis", "Docker"],
    href: "https://github.com/Zyrexam/Token-Bucket-Rate-Limiter",
    category: "Systems",    detail: {
      tagline: "Per-client, per-endpoint token buckets enforced atomically in Redis.",
      problem:
        "A rate limit that is checked and then updated in two round trips can be exceeded by parallel requests. The service has to decide and decrement in one atomic step, and it still has to answer when Redis is down.",
      architecture: [
        "POST /v1/check takes a client ID and endpoint, and returns allowed, remaining, limit, and retryAfterSeconds.",
        "Limits resolve endpoint first, then client tier, then the global default; the free and premium tiers set different capacities and refill rates per endpoint.",
        "One Lua script runs in Redis: read tokens and last refill time, refill from elapsed time, consume one token, write both values back.",
        "Responses carry X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After on 429; 200 means allowed, 429 rate limited, 400 validation error.",
      ],
      decisions: [
        "The Lua script keeps decision and decrement atomic, with no lock and no race under parallel load.",
        "Fail-open is configurable: if Redis is unavailable the service can allow the request instead of taking the API down.",
        "Redis holds the counters because a bucket is short-lived state that must be shared across service instances.",
      ],
      limits: [
        "The 31 unit tests run without a live Redis; the end-to-end script needs Docker Compose up.",
        "Tier limits live in application.properties, so changing one is a config change and restart.",
        "Fail-open trades correctness for availability while Redis is down.",
      ],
    },
  },
];
