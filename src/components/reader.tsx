"use client";
import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useStudy } from "./study";
import { due, reviewIn } from "@/lib/progress";
import type { Lesson } from "@/lib/catalog";

export function Finish({ id, lessons }: { id: string; lessons: string[] }) {
  const { data, update, ready } = useStudy();
  const [now] = useState(() => Date.now());
  const current = data[id];
  const started = !!current?.started;
  const count = lessons.filter((l) => data[l]?.completed).length;
  useEffect(() => {
    if (ready && !started) update(id, "start");
  }, [id, started, ready, update]);
  return (
    <div>
      <div role="status">
        {current?.completed && (
          <>
            <p className="accent font-semibold">
              ✓{" "}
              {count === lessons.length ? "Module complete" : "Lesson complete"}
            </p>
            <p className="muted text-sm">
              {count} of {lessons.length} in this module ·{" "}
              {due(current, now) ? (
                <Link className="underline" href={`/library/${id}?review=1`}>
                  Recall is due
                </Link>
              ) : (
                `Recall ${reviewIn(current, now)}`
              )}
            </p>
          </>
        )}
      </div>
      {!current?.completed && (
        <button
          className="solid"
          disabled={!ready}
          onClick={() => update(id, "complete")}
        >
          Mark complete
        </button>
      )}
    </div>
  );
}
export function Recall({
  id,
  recall,
  review = false,
}: {
  id: string;
  recall: Lesson["recall"];
  review?: boolean;
}) {
  const { update, data, ready } = useStudy();
  const [now] = useState(() => Date.now());
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);
  const answer = useId();
  const current = data[id];
  return (
    <section className="panel my-8">
      <h2>From memory</h2>
      <p className="my-4">{recall.question}</p>
      <textarea
        aria-label="Your answer"
        placeholder="Write or say your answer before checking."
        className="w-full p-3 border rounded-lg mb-4"
        rows={3}
      />
      <button
        className={shown ? "accent" : "solid"}
        aria-expanded={shown}
        aria-controls={answer}
        onClick={() => setShown(!shown)}
      >
        {shown ? "Hide explanation" : "Check your reasoning"}
      </button>
      <div id={answer} hidden={!shown}>
        <p className="my-4">{recall.explanation}</p>
        {review &&
          ready &&
          current?.completed &&
          !done &&
          due(current, now) && (
            <button
              className="solid"
              onClick={() => {
                update(id, "review");
                setDone(true);
              }}
            >
              Finish review
            </button>
          )}
      </div>
      {review && (
        <div role="status">
          {ready && current?.completed && (done || !due(current, now)) && (
            <p className="mt-4">
              {done ? "Reviewed. " : ""}Next recall {reviewIn(current, now)}.{" "}
              <Link className="accent" href="/progress">
                Back to progress →
              </Link>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
