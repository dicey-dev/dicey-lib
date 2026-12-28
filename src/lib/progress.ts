export type RecordState = {
  started?: number;
  completed?: number;
  saved?: boolean;
  reviewed?: number;
};
export type Progress = Record<string, RecordState>;
export const events = [
  "start",
  "complete",
  "bookmark",
  "remove",
  "review",
] as const;
export type StudyEvent = (typeof events)[number];
export const DAY = 86_400_000;

// Events are idempotent and return the same object when nothing changes, so retries are harmless.
export function applyEvent(
  state: RecordState,
  action: StudyEvent,
  now: number,
): RecordState {
  switch (action) {
    case "start":
      return state.started ? state : { ...state, started: now };
    case "complete":
      return state.completed
        ? state
        : { ...state, started: state.started ?? now, completed: now };
    case "bookmark":
      return state.saved ? state : { ...state, saved: true };
    case "remove":
      return state.saved ? { ...state, saved: false } : state;
    // An early review doesn't count, so repeated clicks can't push the next one back.
    case "review":
      return due(state, now) ? { ...state, reviewed: now } : state;
  }
}

// First recall two days after completion, then weekly after each review.
export function nextReview(state: RecordState): number | undefined {
  if (!state.completed) return undefined;
  return state.reviewed ? state.reviewed + 7 * DAY : state.completed + 2 * DAY;
}
export function due(state: RecordState, now: number) {
  const at = nextReview(state);
  return at !== undefined && now >= at;
}
export function reviewIn(state: RecordState, now: number) {
  const days = Math.max(
    1,
    Math.round(((nextReview(state) ?? now) - now) / DAY),
  );
  return days === 1 ? "in 1 day" : `in ${days} days`;
}

export function milestone(completed: number) {
  const steps = [1, 5, 10, 25, 50];
  if (!completed)
    return "Complete your first lesson to reach your first milestone.";
  if (steps.includes(completed) || completed % 50 === 0)
    return `Milestone reached: ${completed} ${completed === 1 ? "lesson" : "lessons"} complete.`;
  const next =
    steps.find((n) => n > completed) ?? Math.ceil(completed / 50) * 50;
  const left = next - completed;
  return `${left} more ${left === 1 ? "lesson" : "lessons"} to reach ${next}.`;
}

// Browser storage can be edited or damaged. Keep valid fields; throw if the whole value is unusable.
export function parseProgress(raw: string | null): Progress {
  const value: unknown = JSON.parse(raw ?? "{}");
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid progress");
  const time = (v: unknown) =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : undefined;
  return Object.fromEntries(
    Object.entries(value).flatMap(([id, v]) => {
      if (!v || typeof v !== "object") return [];
      const state: RecordState = {};
      for (const k of ["started", "completed", "reviewed"] as const) {
        const t = time(v[k]);
        if (t !== undefined) state[k] = t;
      }
      if (typeof v.saved === "boolean") state.saved = v.saved;
      return Object.keys(state).length ? [[id, state]] : [];
    }),
  );
}
