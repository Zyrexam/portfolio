import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const SEND_TTL_MS = 24 * 60 * 60 * 1000;
const hits = new Map<string, number[]>();
type SendOutcome = { ok: true } | { ok: false; error: string };
type SendRecord = {
  payload: string;
  result: Promise<SendOutcome>;
  expiresAt: number;
};
const sends = new Map<string, SendRecord>();

// shortcut: the rate limit resets per serverless instance; move it to a shared store if the form is abused.
function isRateLimited(ip: string) {
  const now = Date.now();

  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      const recent = times.filter((time) => now - time < WINDOW_MS);
      if (recent.length === 0) hits.delete(key);
      else hits.set(key, recent);
    }
  }

  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.set(ip, recent);
  return recent.length >= MAX_REQUESTS;
}

function recordHit(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
}

function pruneSends() {
  if (sends.size <= 1000) return;
  const now = Date.now();
  for (const [key, record] of sends) {
    if (record.expiresAt <= now) sends.delete(key);
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.RESEND_TO;

  if (!apiKey || !to) {
    return NextResponse.json(
      { error: "The contact form is not configured yet." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;

  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name =
    typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";

  if (company) {
    return NextResponse.json({ ok: true });
  }

  if (
    name.length === 0 ||
    name.length > 100 ||
    !EMAIL.test(email) ||
    email.length > 200 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Add your name, a valid email, and a message of 10–5000 characters." },
      { status: 400 }
    );
  }

  const idempotencyKey =
    typeof body.idempotencyKey === "string" ? body.idempotencyKey.trim() : "";
  if (idempotencyKey.length === 0 || idempotencyKey.length > 200) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown";

  const payload = {
    from: process.env.RESEND_FROM ?? "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio contact from ${name}`,
    text: `${name} <${email}>\n\n${message}`,
  };
  const payloadKey = JSON.stringify(payload);

  const stored = sends.get(idempotencyKey);
  if (stored && stored.expiresAt <= Date.now()) sends.delete(idempotencyKey);
  const prior = sends.get(idempotencyKey);
  if (prior) {
    if (prior.payload !== payloadKey) {
      return NextResponse.json(
        { error: "This message key was already used for a different message." },
        { status: 409 }
      );
    }
    const outcome = await prior.result;
    if (!outcome.ok) {
      return NextResponse.json({ error: outcome.error }, { status: 502 });
    }
    return NextResponse.json({ ok: true, duplicate: true });
  }

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Try again in a few minutes." },
      { status: 429 }
    );
  }

  if (request.signal.aborted) {
    return new Response(null, { status: 499 });
  }

  pruneSends();
  const result = (async (): Promise<SendOutcome> => {
    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send(payload, { idempotencyKey });
      if (error) {
        sends.delete(idempotencyKey);
        return {
          ok: false,
          error: "The message could not be sent. Try LinkedIn instead.",
        };
      }
      recordHit(ip);
      return { ok: true };
    } catch {
      sends.delete(idempotencyKey);
      return {
        ok: false,
        error: "The message could not be sent. Try LinkedIn instead.",
      };
    }
  })();
  sends.set(idempotencyKey, {
    payload: payloadKey,
    result,
    expiresAt: Date.now() + SEND_TTL_MS,
  });

  const outcome = await result;
  if (!outcome.ok) {
    return NextResponse.json({ error: outcome.error }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
