import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import {
  applyEvent,
  type Progress,
  type RecordState,
  type StudyEvent,
} from "./progress";

export function openStore(file: string) {
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS progress (
      user_id TEXT NOT NULL, lesson TEXT NOT NULL, data TEXT NOT NULL CHECK(json_valid(data)),
      PRIMARY KEY(user_id,lesson)
    )`);
  const all = db.prepare("SELECT lesson,data FROM progress WHERE user_id=?");
  const one = db.prepare(
    "SELECT data FROM progress WHERE user_id=? AND lesson=?",
  );
  const put = db.prepare(
    "INSERT INTO progress VALUES(?,?,?) ON CONFLICT(user_id,lesson) DO UPDATE SET data=excluded.data",
  );
  function read(user: string): Progress {
    return Object.fromEntries(
      all.all(user).map((r) => [String(r.lesson), JSON.parse(String(r.data))]),
    );
  }
  function write(
    user: string,
    id: string,
    event: StudyEvent,
    now = Date.now(),
  ): RecordState {
    // Lock before reading so updates from two devices can't overwrite each other.
    db.exec("BEGIN IMMEDIATE");
    try {
      const row = one.get(user, id);
      const before: RecordState = row ? JSON.parse(String(row.data)) : {};
      const state = applyEvent(before, event, now);
      if (state !== before) put.run(user, id, JSON.stringify(state));
      db.exec("COMMIT");
      return state;
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  }
  return { read, write, close: () => db.close() };
}
let store: ReturnType<typeof openStore> | undefined;
export function progressStore() {
  return (store ??= openStore(
    process.env.DICEY_DATABASE || ".data/progress.sqlite",
  ));
}
