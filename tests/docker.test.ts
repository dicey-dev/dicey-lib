import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import test from "node:test";
import { dockerGlossary } from "../library/docker/glossary";
import { compare } from "../library/docker/inside-a-container/namespaces/compare";
import {
  all,
  look,
} from "../library/docker/inside-a-container/namespaces/model";
import {
  memory,
  MEMORY_LIMIT,
  schedule,
} from "../library/docker/inside-a-container/limits/model";
import { build } from "../library/docker/inside-a-container/layers/cache";
import {
  imageSize,
  visible,
  writableSize,
} from "../library/docker/inside-a-container/layers/model";
import {
  recreate,
  seen,
  start,
  write,
} from "../library/docker/inside-a-container/mounts/model";
import { stop } from "../library/docker/inside-a-container/signals/model";

test("sharing process IDs leaves the app's files private", () => {
  const seenByApp = look({ ...all(true), pid: false });
  assert.equal(seenByApp.ownPid, 4312);
  assert.equal(seenByApp.files, look(all(true)).files);
});

test("ps follows the mounted /proc, not just the PID namespace", () => {
  const seenByApp = look({ ...all(true), files: false });
  assert.equal(seenByApp.ownPid, 1);
  assert.ok(seenByApp.ps.includes("1 systemd"));
  assert.deepEqual(look(all(true)).ps, ["1 web"]);
});

test("docker exec shares every namespace and a network helper shares its network", () => {
  assert.ok(compare("exec").every((row) => row.same));
  const shared = (name: "helper" | "host") =>
    compare(name)
      .filter((row) => row.same)
      .map((row) => row.view);
  assert.deepEqual(shared("helper"), ["Network", "Users"]);
  assert.deepEqual(shared("host"), ["Users"]);
});

test("CPU limits pause work until the next period", () => {
  assert.equal(schedule(0.5, 1).finish, 350);
  assert.equal(schedule(0.75, 1, 300).finish, 375);
  assert.equal(schedule(1, 1).finish, 200);
  assert.equal(schedule(1, 4).finish, 125);
  assert.equal(schedule(1, 4).slices[0].run, 25);
  assert.equal(schedule(2, 1).finish, 200);
});

test("memory pressure drops file cache before the app is killed", () => {
  assert.deepEqual(memory(96), { killed: false, cache: 96, reclaiming: false });
  assert.deepEqual(memory(MEMORY_LIMIT), {
    killed: false,
    cache: 0,
    reclaiming: true,
  });
  assert.equal(memory(MEMORY_LIMIT + 16).killed, true);
});

test("edits copy whole files up and deletions free nothing in the image", () => {
  assert.equal(imageSize, 341);
  assert.equal(writableSize({ "/app/archive.tar": "copy" }), 300);
  const deleted = { "/app/archive.tar": "whiteout" } as const;
  assert.equal(writableSize(deleted), 0);
  assert.equal(visible(deleted).length, 2);
});

test("a cache miss reruns every later step", () => {
  assert.equal(build("source-first", "nothing").seconds, 0);
  assert.equal(build("source-first", "source").seconds, 76);
  assert.equal(build("manifest-first", "source").seconds, 16);
  assert.equal(build("manifest-first", "dependencies").seconds, 77);
});

test("a bind mount hides image files and a new volume receives them", () => {
  assert.deepEqual(seen(start), ["seed.db"]);
  assert.deepEqual(seen(recreate(start, "bind")), []);
  assert.deepEqual(seen(recreate(start, "volume")), ["seed.db"]);
});

test("files outlive the container only when they are in a mount", () => {
  assert.deepEqual(seen(recreate(write(start))), ["seed.db"]);
  const volume = write(recreate(start, "volume"));
  assert.deepEqual(seen(recreate(volume)), ["seed.db", "note.txt"]);
  const bind = recreate(start, "bind");
  assert.deepEqual(seen(write(bind)), []);
  assert.deepEqual(seen(recreate(write({ ...bind, owner: "1000" }))), [
    "note.txt",
  ]);
});

test("only a signalled server with a handler stops cleanly", () => {
  assert.equal(stop("script", true).exit, 137);
  assert.equal(stop("exec", false).seconds, 10);
  assert.equal(stop("exec", true).clean, true);
  assert.deepEqual(
    [stop("init", false).exit, stop("init", false).clean],
    [143, false],
  );
  assert.equal(stop("init", true).clean, true);
});

test("every highlighted term has a glossary entry and every entry is used", () => {
  const used = globSync("library/docker/**/*.tsx").flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(/<Term id="([^"]+)"/g)].map(
      ([, id]) => id,
    ),
  );
  assert.deepEqual(
    [...new Set(used)].sort(),
    dockerGlossary.map((entry) => entry.slug).sort(),
  );
});
