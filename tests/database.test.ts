import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { openStore } from "../src/lib/database";
import { DAY, type StudyEvent } from "../src/lib/progress";

const now = 1_800_000_000_000;
const lesson = "test/module/lesson";
function tempFile(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "dicey-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return join(dir, "nested", "progress.sqlite");
}

test("accounts can't see or change each other's progress", (t) => {
  const store = openStore(tempFile(t));
  t.after(() => store.close());
  store.write("alice", lesson, "complete", now);
  assert.deepEqual(store.read("bob"), {});
  store.write("bob", lesson, "bookmark", now + 1);
  assert.deepEqual(store.read("alice"), {
    [lesson]: { started: now, completed: now },
  });
  assert.deepEqual(store.read("bob"), { [lesson]: { saved: true } });
  assert.deepEqual(store.read("alice' OR '1'='1"), {});
});

test("progress survives reopening the database", (t) => {
  const file = tempFile(t);
  const first = openStore(file);
  first.write("alice", lesson, "complete", now);
  first.close();
  const second = openStore(file);
  t.after(() => second.close());
  assert.deepEqual(second.write("alice", lesson, "review", now + 2 * DAY), {
    started: now,
    completed: now,
    reviewed: now + 2 * DAY,
  });
});

test("two connections combine updates to one lesson", (t) => {
  const file = tempFile(t);
  const phone = openStore(file),
    laptop = openStore(file);
  t.after(() => {
    phone.close();
    laptop.close();
  });
  phone.write("alice", lesson, "start", now);
  laptop.write("alice", lesson, "bookmark", now + 1);
  phone.write("alice", lesson, "complete", now + 2);
  assert.deepEqual(laptop.read("alice"), {
    [lesson]: { started: now, saved: true, completed: now + 2 },
  });
});

test("events that change nothing don't create a record", (t) => {
  const store = openStore(tempFile(t));
  t.after(() => store.close());
  assert.deepEqual(store.write("alice", lesson, "review", now), {});
  store.write("alice", lesson, "remove", now);
  assert.deepEqual(store.read("alice"), {});
});

test("a failed write rolls back and leaves the store usable", (t) => {
  const store = openStore(tempFile(t));
  t.after(() => store.close());
  store.write("alice", lesson, "start", now);
  assert.throws(() =>
    store.write("alice", lesson, "unknown" as StudyEvent, now),
  );
  assert.deepEqual(store.read("alice"), { [lesson]: { started: now } });
  store.write("alice", lesson, "complete", now + 1);
  assert.equal(store.read("alice")[lesson].completed, now + 1);
});
