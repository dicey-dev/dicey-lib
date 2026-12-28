import assert from "node:assert/strict";
import test from "node:test";
import {
  applyEvent,
  DAY,
  due,
  milestone,
  nextReview,
  parseProgress,
  reviewIn,
} from "../src/lib/progress";

const now = 1_800_000_000_000;

test("start and complete keep their first timestamps", () => {
  const started = applyEvent({}, "start", now);
  assert.deepEqual(started, { started: now });
  assert.equal(applyEvent(started, "start", now + 1), started);
  const completed = applyEvent(started, "complete", now + 2);
  assert.deepEqual(completed, { started: now, completed: now + 2 });
  assert.equal(applyEvent(completed, "complete", now + 3), completed);
  assert.deepEqual(applyEvent({}, "complete", now), {
    started: now,
    completed: now,
  });
});

test("bookmarks don't touch study progress or mutate state", () => {
  const state = Object.freeze({ started: now, completed: now });
  const saved = applyEvent(state, "bookmark", now + 1);
  assert.deepEqual(saved, { started: now, completed: now, saved: true });
  assert.deepEqual(applyEvent(saved, "remove", now + 2), {
    started: now,
    completed: now,
    saved: false,
  });
  assert.deepEqual(applyEvent({}, "remove", now), {});
});

test("recall is due two days after completion, then weekly", () => {
  const state = { started: now, completed: now };
  assert.equal(due({ started: now }, now + 99 * DAY), false);
  assert.equal(due(state, now + 2 * DAY - 1), false);
  assert.equal(due(state, now + 2 * DAY), true);
  const at = now + 3 * DAY;
  const reviewed = applyEvent(state, "review", at);
  assert.equal(nextReview(reviewed), at + 7 * DAY);
  assert.equal(due(reviewed, at + 7 * DAY - 1), false);
  assert.equal(due(reviewed, at + 7 * DAY), true);
});

test("early, repeated, and incomplete reviews don't move the schedule", () => {
  const state = { started: now, completed: now };
  assert.equal(applyEvent(state, "review", now + DAY), state);
  const reviewed = applyEvent(state, "review", now + 2 * DAY);
  assert.equal(applyEvent(reviewed, "review", now + 2 * DAY + 1), reviewed);
  assert.deepEqual(applyEvent({ started: now }, "review", now + 99 * DAY), {
    started: now,
  });
});

test("review countdown uses whole days", () => {
  const state = { completed: now };
  assert.equal(reviewIn(state, now - 60_000), "in 2 days");
  assert.equal(reviewIn(state, now + DAY), "in 1 day");
  assert.equal(reviewIn(state, now + 2 * DAY - 1), "in 1 day");
});

test("milestones celebrate a step or point to the next one", () => {
  assert.match(milestone(0), /first lesson/);
  assert.equal(milestone(1), "Milestone reached: 1 lesson complete.");
  assert.equal(milestone(4), "1 more lesson to reach 5.");
  assert.equal(milestone(26), "24 more lessons to reach 50.");
  assert.equal(milestone(100), "Milestone reached: 100 lessons complete.");
  assert.equal(milestone(101), "49 more lessons to reach 150.");
});

test("stored progress keeps valid fields and rejects unusable values", () => {
  assert.deepEqual(parseProgress(null), {});
  assert.deepEqual(
    parseProgress(
      JSON.stringify({
        good: { started: now, saved: true, extra: 1 },
        partial: { started: "yesterday", completed: now },
        bad: null,
        empty: { started: -1 },
      }),
    ),
    { good: { started: now, saved: true }, partial: { completed: now } },
  );
  for (const raw of ["{", "null", "[]", "1"])
    assert.throws(() => parseProgress(raw));
});
