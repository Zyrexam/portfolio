"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon } from "@/components/icons";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok"; message: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(10_000),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "The message could not be sent.");
      }

      form.reset();
      setStatus({ kind: "ok", message: "Message sent. I'll reply by email." });
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === "TimeoutError";
      setStatus({
        kind: "error",
        message: timedOut
          ? "The request timed out. Try again, or reach me on LinkedIn."
          : error instanceof Error
            ? error.message
            : "The message could not be sent.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div>
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          maxLength={100}
        />
      </div>

      <div>
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          maxLength={200}
        />
      </div>

      <div>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="A few lines about the role, team, or problem."
          required
          minLength={10}
          maxLength={5000}
        />
      </div>

      <div className="honeypot">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send Message"}
        <ArrowRightIcon className="size-4" />
      </button>

      <p role={status.kind === "error" ? "alert" : "status"} className="meta">
        {status.kind === "ok" || status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
