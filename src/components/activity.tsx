"use client";
import Link from "next/link";
import { Bookmark, Check, ChevronRight } from "lucide-react";
import { lessonsOf, type Shelf } from "@/lib/catalog";
import { due, milestone, nextReview, reviewIn } from "@/lib/progress";
import { useStudy } from "./study";
import { Empty } from "./empty";
import { useState } from "react";

export function Save({ id }: { id: string }) {
  const { ready, data, update } = useStudy();
  const saved = !!data[id]?.saved;
  return (
    <button
      disabled={!ready}
      className="symbol"
      aria-label={saved ? "Remove bookmark" : "Bookmark lesson"}
      aria-pressed={saved}
      onClick={() => update(id, saved ? "remove" : "bookmark")}
    >
      <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function LessonRows({
  lessons,
}: {
  lessons: ReturnType<typeof lessonsOf>;
}) {
  const { data } = useStudy();
  return (
    <ul>
      {lessons.map((l) => (
        <li key={l.id} className="row flex items-center gap-3">
          <Link
            className="flex items-center justify-between grow py-5 gap-4"
            href={"/library/" + l.id}
          >
            <div>
              <p className="muted text-sm mb-1">
                {l.subject} / {l.module} · {l.minutes} min
              </p>
              <strong>{l.title}</strong>
            </div>
            {data[l.id]?.completed ? (
              <Check aria-label="Completed" className="accent" />
            ) : (
              <ChevronRight size={17} />
            )}
          </Link>
          <Save id={l.id} />
        </li>
      ))}
    </ul>
  );
}
export function Activity({
  shelf,
  bookmarks = false,
}: {
  shelf: Shelf;
  bookmarks?: boolean;
}) {
  const { data, ready, signedIn } = useStudy();
  const [now] = useState(() => Date.now());
  const lessons = lessonsOf(shelf).filter((l) =>
    bookmarks ? data[l.id]?.saved : data[l.id]?.started,
  );
  const completed = lessons.filter((l) => data[l.id]?.completed);
  const review = completed.filter((l) => due(data[l.id], now));
  const upcoming = completed
    .map((l) => data[l.id])
    .sort((a, b) => nextReview(a)! - nextReview(b)!)[0];
  return (
    <>
      <div className="page-heading">
        <h1>{bookmarks ? "Bookmarks" : "Progress"}</h1>
        <p className="muted mt-3">
          {signedIn
            ? "Synced with your account."
            : "Saved in this browser while you’re a guest."}
        </p>
      </div>
      {!ready ? (
        <p role="status">Loading…</p>
      ) : !lessons.length ? (
        <Empty
          title={bookmarks ? "No bookmarks yet" : "Your progress starts here"}
          copy={
            bookmarks
              ? "Use the bookmark icon on a lesson to save it here."
              : "Start a lesson to track your progress and see upcoming reviews."
          }
        >
          <Link href="/" className="solid">
            Browse library
          </Link>
        </Empty>
      ) : bookmarks ? (
        <LessonRows lessons={lessons} />
      ) : (
        <>
          <div className="panel mb-7 flex flex-wrap gap-6 sm:gap-12">
            {[
              [lessons.length - completed.length, "In progress"],
              [completed.length, "Completed"],
              [review.length, "Due for review"],
            ].map(([n, label]) => (
              <div key={label}>
                <strong className="text-3xl block">{n}</strong>
                {label}
              </div>
            ))}
            <p className="muted w-full">{milestone(completed.length)}</p>
          </div>
          {!review.length && upcoming && (
            <p className="muted mb-8">Next recall {reviewIn(upcoming, now)}.</p>
          )}
          {review.length > 0 && (
            <section className="mb-8">
              <h2>Recall from memory</h2>
              {review.map((l) => (
                <Link
                  className="row py-4 block"
                  key={l.id}
                  href={"/library/" + l.id + "?review=1"}
                >
                  {l.title} →
                </Link>
              ))}
            </section>
          )}
          <h2>My lessons</h2>
          <LessonRows lessons={lessons} />
        </>
      )}
    </>
  );
}
