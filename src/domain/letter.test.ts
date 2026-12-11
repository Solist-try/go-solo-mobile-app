import assert from "node:assert/strict";
import test from "node:test";
import { packLetter, subjectProblem, unpackLetter } from "./letter.ts";
import { defaultNoteChoice, noteAllowed, noteRoom } from "./note-prefs.ts";
import { pushCopy } from "./policy.ts";

test("a conversation subject starts empty and stays required", () => {
  assert.equal(subjectProblem(""), "Please add a short subject.");
  assert.equal(subjectProblem("   "), "Please add a short subject.");
  assert.equal(subjectProblem("The walk after the article"), "");
  assert.equal(subjectProblem("Hello"), "");
});

test("a saved letter stays a private draft and round-trips", () => {
  const packed = packLetter({ subject: "About the seed", body: "A short note." });
  assert.deepEqual(unpackLetter(packed), { subject: "About the seed", body: "A short note." });
  assert.deepEqual(unpackLetter("just the older letter"), { subject: "", body: "just the older letter" });
});

test("a lock-screen line names the person and leaves the letter out", () => {
  const reply = pushCopy("reply", "Oliver", "campfire");
  assert.equal(reply.body, "Oliver replied around the Campfire.");
  assert.equal(reply.body.includes("divorce"), false);
  assert.equal(pushCopy("request", "Oliver").body, "Oliver would like to start a conversation.");
  assert.equal(pushCopy("seed", "Sara").body, "Sara offered support for your Seed.");
  assert.equal(pushCopy("message").body, "You have a new conversation.");
  assert.equal(pushCopy("request").body, "A new conversation request is waiting.");
  assert.equal(pushCopy("seed").body, "Support was offered for your Seed.");
  assert.equal(pushCopy("reply", "A member", "campfire").body, "A reply is waiting around the Campfire.");
  assert.equal(pushCopy("reply", "Someone", "story").body, "A reply is waiting around Out There.");
  const secret = "I saw your divorce Seed and the whole letter";
  assert.equal(pushCopy("message", secret).body.includes("divorce"), false);
  assert.ok(pushCopy("reply", "A".repeat(80), "campfire").body.length < 80);
});

test("note choices follow the room, not a new feed", () => {
  const choice = { ...defaultNoteChoice(), campfire: false };
  assert.equal(noteRoom("/campfire/12"), "campfire");
  assert.equal(noteAllowed(choice, "/campfire/12"), false);
  assert.equal(noteAllowed(choice, "/conversations/4"), true);
  assert.equal(noteRoom("/notices"), "community");
});
