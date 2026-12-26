"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon } from "@/components/icons";
import {
  contactReducer,
  initialContactState,
  type ContactState,
} from "@/lib/contact-reducer";

export function ContactForm() {
  const [state, setState] = useState<ContactState>(initialContactState);
  const status = state.status;
  const activeRequestRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;
    return () => {
      controller.abort();
      activeRequestRef.current = null;
      if (abortRef.current === controller) abortRef.current = null;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const snapshot = JSON.stringify([
      data.name ?? "",
      data.email ?? "",
      data.message ?? "",
      data.company ?? "",
    ]);

    const requestId = crypto.randomUUID();
    const nextState = contactReducer(state, {
      type: "submit",
      requestId,
      newKey: crypto.randomUUID(),
      snapshot,
    });
    if (nextState.status.kind !== "sending") return;
    const idempotencyKey = nextState.status.idempotencyKey;

    activeRequestRef.current = requestId;
    setState(nextState);

    const isCurrent = () => activeRequestRef.current === requestId;

    try {
      const controller = abortRef.current ?? new AbortController();
      const timeoutSignal = AbortSignal.timeout(10_000);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, idempotencyKey }),
        signal: AbortSignal.any([timeoutSignal, controller.signal]),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "The message could not be sent.");
      }

      if (!isCurrent()) return;

      form.reset();
      setState((current) =>
        contactReducer(current, {
          type: "success",
          requestId,
          message: "Message sent. I'll reply by email.",
        })
      );
    } catch (error) {
      if (!isCurrent()) return;

      const timedOut = error instanceof DOMException && error.name === "TimeoutError";
      if (timedOut) {
        setState((current) =>
          contactReducer(current, {
            type: "timeout",
            requestId,
            message: "Sending could not be confirmed. Retry will not send a duplicate.",
          })
        );
        return;
      }

      setState((current) =>
        contactReducer(current, {
          type: "error",
          requestId,
          message:
            error instanceof Error ? error.message : "The message could not be sent.",
        })
      );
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
          readOnly={status.kind === "sending"}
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
          readOnly={status.kind === "sending"}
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
          readOnly={status.kind === "sending"}
        />
      </div>

      <div className="honeypot">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          readOnly={status.kind === "sending"}
        />
      </div>

      <button type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send Message"}
        <ArrowRightIcon className="size-4" />
      </button>

      <p
        role={status.kind === "error" || status.kind === "unknown" ? "alert" : "status"}
        className="meta"
      >
        {status.kind === "ok" || status.kind === "error" || status.kind === "unknown"
          ? status.message
          : ""}
      </p>
    </form>
  );
}
