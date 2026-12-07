import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

// shortcut: the rate limit resets per serverless instance; move it to a shared store if the form is abused.
function isRateLimited(ip: string) {
  if (hits.size > 1000) {
    hits.clear();
  }

  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);
  return false;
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
    body = (await request.json()) as Record<string, unknown>;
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

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Try again in a few minutes." },
      { status: 429 }
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM ?? "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio contact from ${name}`,
    text: `${name} <${email}>\n\n${message}`,
  });

  if (error) {
    return NextResponse.json(
      { error: "The message could not be sent. Try LinkedIn instead." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
