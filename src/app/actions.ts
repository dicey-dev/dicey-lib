"use server";
import { readerId } from "@/lib/auth";
import { progressStore } from "@/lib/database";
import { events, type StudyEvent } from "@/lib/progress";
import { library } from "@library/index";
import { catalog, lessonsOf } from "@/lib/catalog";

// The account always comes from the session, never from the browser's arguments.
export async function record(id: string, event: StudyEvent) {
  const user = await readerId();
  if (!user) throw new Error("Sign in to sync progress");
  if (
    !events.includes(event) ||
    !lessonsOf(catalog(library)).some((l) => l.id === id)
  )
    throw new Error("Invalid progress update");
  return progressStore().write(user, id, event);
}
