import assert from "node:assert/strict";
import test from "node:test";
import {
  bothAgreedToAnotherSession,
  continuationIsNeutral,
  conversationLife,
  conversationLifeLabel,
  decideContact,
  peopleOnSimilarPaths,
  pushCopy,
  redactError,
  sameMessagingReady,
  parseSessionWindow,
  seedAcceptsSupport,
} from "./policy.ts";
import type { World } from "./types.ts";

test("contextual contact requires a real shared context", () => {
  const denied = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "contextual",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: false,
    contexts: [],
  });
  assert.equal(denied.allowed, false);

  const allowed = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "contextual",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: false,
    contexts: ["seed-support"],
  });
  assert.equal(allowed.allowed, true);
});

test("sharing a waypoint is not enough to start a conversation", () => {
  const sitting = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "contextual",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: false,
    contexts: ["waypoint-membership" as never],
  });
  assert.equal(sitting.allowed, false);

  const discussed = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "contextual",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: false,
    contexts: ["waypoint-discussion"],
  });
  assert.equal(discussed.allowed, true);
});

test("a block overrides anyone", () => {
  const decision = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "anyone",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: true,
    contexts: ["campfire"],
  });
  assert.equal(decision.allowed, false);
  assert.equal(decision.message.includes("blocked"), false);
});

test("none for now refuses private contact without calling it permanent", () => {
  const decision = decideContact({
    viewerId: "a",
    targetId: "b",
    targetPreference: "none",
    targetTakingSpace: false,
    viewerBlockedTarget: false,
    targetBlockedViewer: false,
    contexts: ["same"],
  });
  assert.equal(decision.allowed, false);
});

test("same introduction cannot message until both people consent", () => {
  assert.equal(sameMessagingReady(null, null), false);
  assert.equal(sameMessagingReady("accepted", null), false);
  assert.equal(sameMessagingReady("accepted", "declined"), false);
  assert.equal(sameMessagingReady("accepted", "accepted"), true);
});

test("a resting or completed seed does not take new support", () => {
  assert.equal(seedAcceptsSupport("active"), true);
  assert.equal(seedAcceptsSupport("resting"), false);
  assert.equal(seedAcceptsSupport("completed"), false);
});

test("another session happens only when both people agree", () => {
  assert.equal(bothAgreedToAnotherSession({ continuationA: true, continuationB: null }), false);
  assert.equal(bothAgreedToAnotherSession({ continuationA: true, continuationB: false }), false);
  assert.equal(bothAgreedToAnotherSession({ continuationA: true, continuationB: true }), true);
  assert.equal(continuationIsNeutral({ continuationA: true, continuationB: null }), true);
});

test("push text does not carry a message body or a seed title", () => {
  const copy = pushCopy("message");
  assert.equal(copy.body.includes("password"), false);
  assert.equal(JSON.stringify(pushCopy("seed")).toLowerCase().includes("seed title"), false);
  assert.equal(pushCopy("message").body.length < 80, true);
});

test("a session window has to be chosen, and it has to end", () => {
  const now = Date.parse("2026-10-18T12:00:00Z");
  const ok = parseSessionWindow("2026-10-18 15:00", "2026-10-18 16:00", now);
  assert.ok(ok);
  assert.equal(parseSessionWindow("2026-10-18 10:00", "2026-10-18 11:00", now), null);
  assert.equal(parseSessionWindow("2026-10-18 15:00", "2026-10-20 15:00", now), null);
});

test("a conversation is waiting, open, or closed", () => {
  assert.equal(conversationLife("request"), "new");
  assert.equal(conversationLife("accepted"), "open");
  assert.equal(conversationLife("closed"), "closed");
  assert.equal(conversationLifeLabel("new"), "Waiting");
  assert.equal(conversationLifeLabel("open"), "Open");
  assert.equal(conversationLifeLabel("closed"), "Closed");
});

test("similar paths are shared participation, not the whole house", () => {
  const world = {
    memberships: [
      { userId: "a", waypointId: "w1", joinedAt: "" },
      { userId: "b", waypointId: "w1", joinedAt: "" },
      { userId: "c", waypointId: "w2", joinedAt: "" },
    ],
    userSeeds: [
      { id: "1", userId: "a", seedId: "s1", status: "active", goal: "", checkIns: [], createdAt: "" },
      { id: "2", userId: "d", seedId: "s1", status: "active", goal: "", checkIns: [], createdAt: "" },
    ],
    profiles: [
      { id: "b", showWaypoints: true },
      { id: "c", showWaypoints: true },
      { id: "h", showWaypoints: false },
    ],
  } as unknown as World;
  world.memberships.push({ userId: "h", waypointId: "w1", joinedAt: "" });
  const ids = peopleOnSimilarPaths(world, "a");
  assert.deepEqual(ids.sort(), ["b", "d"]);
});

test("database failures stay private", () => {
  const hidden = redactError('relation "public.conversations" does not exist');
  assert.equal(hidden.code, "unavailable");
  assert.equal(hidden.message.toLowerCase().includes("relation"), false);
  assert.equal(hidden.message.toLowerCase().includes("conversations"), false);
  const password = redactError("password should be at least 8 characters");
  assert.equal(password.message.includes("at least 8"), true);
});
