import { test } from "node:test";
import assert from "node:assert/strict";
import { contactReducer, initialContactState } from "./contact-reducer.ts";

test("timeout keeps the same idempotency key on retry", () => {
  let state = contactReducer(initialContactState, {
    type: "submit",
    requestId: "req-1",
    newKey: "key-1",
    snapshot: "draft-1",
  });
  assert.equal(state.status.kind, "sending");
  assert.equal(state.status.idempotencyKey, "key-1");

  state = contactReducer(state, {
    type: "timeout",
    requestId: "req-1",
    message: "unconfirmed",
  });
  assert.equal(state.status.kind, "unknown");

  state = contactReducer(state, {
    type: "submit",
    requestId: "req-2",
    newKey: "key-2",
    snapshot: "draft-1",
  });
  assert.equal(state.status.kind, "sending");
  assert.equal(state.status.idempotencyKey, "key-1");
  assert.equal(state.status.requestId, "req-2");
});

test("editing the draft generates a new key", () => {
  let state = contactReducer(initialContactState, {
    type: "submit",
    requestId: "req-1",
    newKey: "key-1",
    snapshot: "draft-1",
  });
  state = contactReducer(state, {
    type: "timeout",
    requestId: "req-1",
    message: "unconfirmed",
  });
  state = contactReducer(state, {
    type: "submit",
    requestId: "req-2",
    newKey: "key-2",
    snapshot: "draft-2",
  });
  assert.equal(state.status.kind, "sending");
  assert.equal(state.status.idempotencyKey, "key-2");
});

test("stale requestId response is ignored", () => {
  let state = contactReducer(initialContactState, {
    type: "submit",
    requestId: "req-1",
    newKey: "key-1",
    snapshot: "draft-1",
  });
  state = contactReducer(state, {
    type: "timeout",
    requestId: "req-1",
    message: "unconfirmed",
  });
  state = contactReducer(state, {
    type: "submit",
    requestId: "req-2",
    newKey: "key-2",
    snapshot: "draft-1",
  });
  const active = state;

  const afterStaleSuccess = contactReducer(state, {
    type: "success",
    requestId: "req-1",
    message: "stale",
  });
  assert.deepEqual(afterStaleSuccess, active);

  const afterStaleError = contactReducer(state, {
    type: "error",
    requestId: "req-1",
    message: "stale",
  });
  assert.deepEqual(afterStaleError, active);

  const afterCurrentSuccess = contactReducer(state, {
    type: "success",
    requestId: "req-2",
    message: "sent",
  });
  assert.equal(afterCurrentSuccess.status.kind, "ok");
});

test("unmount aborts a sending request into an unknown state", () => {
  let state = contactReducer(initialContactState, {
    type: "submit",
    requestId: "req-1",
    newKey: "key-1",
    snapshot: "draft-1",
  });
  state = contactReducer(state, { type: "abort" });
  assert.equal(state.status.kind, "unknown");
  assert.equal(state.draft?.key, "key-1");
});
