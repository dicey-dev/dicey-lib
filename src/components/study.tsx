"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { record } from "@/app/actions";
import {
  applyEvent,
  parseProgress,
  type Progress,
  type StudyEvent,
} from "@/lib/progress";

type Study = {
  data: Progress;
  ready: boolean;
  signedIn: boolean;
  update: (id: string, event: StudyEvent) => void;
};
const Context = createContext<Study | null>(null);
export function useStudy() {
  const study = useContext(Context);
  if (!study) throw new Error("useStudy must be used inside StudyProvider");
  return study;
}

// Guest progress lives in localStorage, with an in-memory copy if storage is blocked.
const key = "dicey:guest:v1";
const empty: Progress = {};
type Guest = { data: Progress; error: string };
let guest: Guest | null = null;
const listeners = new Set<() => void>();

function loadGuest(): Guest {
  let raw: string | null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return {
      data: guest?.data ?? empty,
      error: "Progress is temporary because browser storage is unavailable.",
    };
  }
  try {
    return { data: parseProgress(raw), error: "" };
  } catch {
    return {
      data: empty,
      error:
        "Saved guest progress couldn’t be read. New activity will replace it.",
    };
  }
}
function readGuest() {
  return (guest ??= loadGuest());
}
function publish(next: Guest) {
  guest = next;
  listeners.forEach((notify) => notify());
}
function onStorage(e: StorageEvent) {
  if (e.key === key || e.key === null) publish(loadGuest());
}
function subscribeGuest(notify: () => void) {
  if (!listeners.size) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    // Nothing is listening for other tabs now, so read storage again next time.
    if (!listeners.size) {
      window.removeEventListener("storage", onStorage);
      if (!guest?.error) guest = null;
    }
  };
}
function updateGuest(id: string, event: StudyEvent) {
  // Start from storage, not this tab's copy, so another tab's changes are kept.
  const current = guest?.error ? guest : loadGuest();
  const data = {
    ...current.data,
    [id]: applyEvent(current.data[id] ?? {}, event, Date.now()),
  };
  try {
    localStorage.setItem(key, JSON.stringify(data));
    publish({ data, error: "" });
  } catch {
    publish({
      data,
      error: "Progress is temporary because browser storage is unavailable.",
    });
  }
}

export function StudyProvider({
  initial,
  children,
}: {
  initial: Progress | null;
  children: ReactNode;
}) {
  const signedIn = initial !== null;
  const local = useSyncExternalStore(subscribeGuest, readGuest, () => null);
  const [account, setAccount] = useState<Progress>(initial ?? empty);
  const [syncError, setSyncError] = useState("");
  const queue = useRef(Promise.resolve());
  const waiting = useRef(0);
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);

  const update = useCallback(
    (id: string, event: StudyEvent) => {
      if (!signedIn) {
        updateGuest(id, event);
        return;
      }
      const now = Date.now();
      setAccount((data) => ({
        ...data,
        [id]: applyEvent(data[id] ?? {}, event, now),
      }));
      waiting.current++;
      queue.current = queue.current.then(async () => {
        // The provider remounts when the account changes. Don't send this account's queue to the next one.
        if (!active.current) return;
        try {
          const saved = await record(id, event);
          waiting.current--;
          // Adopt the server's result unless newer local changes are still on their way.
          if (!waiting.current)
            setAccount((data) => ({ ...data, [id]: saved }));
        } catch {
          waiting.current--;
          setSyncError(
            "Couldn’t sync your changes. Reload to check what was saved and try again.",
          );
        }
      });
    },
    [signedIn],
  );

  const error = signedIn ? syncError : local?.error;
  return (
    <Context.Provider
      value={{
        data: signedIn ? account : (local?.data ?? empty),
        ready: signedIn || local !== null,
        signedIn,
        update,
      }}
    >
      {error && (
        <p role="alert" className="mx-auto p-3 text-center">
          {error}
        </p>
      )}
      {children}
    </Context.Provider>
  );
}
