export type ContactStatus =
  | { kind: "idle" }
  | { kind: "sending"; requestId: string; idempotencyKey: string }
  | { kind: "ok"; message: string }
  | { kind: "error"; message: string }
  | { kind: "unknown"; message: string };

export type ContactDraft = {
  key: string;
  snapshot: string;
};

export type ContactState = {
  status: ContactStatus;
  draft: ContactDraft | null;
};

export type ContactEvent =
  | { type: "submit"; requestId: string; newKey: string; snapshot: string }
  | { type: "success"; requestId: string; message: string }
  | { type: "error"; requestId: string; message: string }
  | { type: "timeout"; requestId: string; message: string }
  | { type: "abort" };

export const initialContactState: ContactState = {
  status: { kind: "idle" },
  draft: null,
};

export const ABORTED_MESSAGE = "Sending was cancelled. Retry will not send a duplicate.";

export function contactReducer(state: ContactState, event: ContactEvent): ContactState {
  switch (event.type) {
    case "submit": {
      const draft =
        state.draft && state.draft.snapshot === event.snapshot
          ? state.draft
          : { key: event.newKey, snapshot: event.snapshot };

      return {
        status: {
          kind: "sending",
          requestId: event.requestId,
          idempotencyKey: draft.key,
        },
        draft,
      };
    }

    case "success": {
      if (state.status.kind !== "sending" || state.status.requestId !== event.requestId) {
        return state;
      }
      return { status: { kind: "ok", message: event.message }, draft: null };
    }

    case "error": {
      if (state.status.kind !== "sending" || state.status.requestId !== event.requestId) {
        return state;
      }
      return { status: { kind: "error", message: event.message }, draft: state.draft };
    }

    case "timeout": {
      if (state.status.kind !== "sending" || state.status.requestId !== event.requestId) {
        return state;
      }
      return { status: { kind: "unknown", message: event.message }, draft: state.draft };
    }

    case "abort": {
      if (state.status.kind !== "sending") return state;
      return { status: { kind: "unknown", message: ABORTED_MESSAGE }, draft: state.draft };
    }
  }
}
