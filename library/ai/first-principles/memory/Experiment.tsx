"use client";

import { useState } from "react";
import { BookOpenText, MessageCircle, SlidersHorizontal } from "lucide-react";
import { answer, initialWeight, probability, train } from "./model";

export function Experiment() {
  const [weight, setWeight] = useState(initialWeight);
  const [corrected, setCorrected] = useState(false);
  const [retrieved, setRetrieved] = useState(false);
  const [message, setMessage] = useState(
    "Correct the hour, then start a fresh chat. Watch the source.",
  );
  const { time, source } = answer(weight, corrected, retrieved);
  const eight = Math.round(100 * probability(weight));
  function clear() {
    setCorrected(false);
    setRetrieved(false);
  }
  return (
    <div className="grid gap-5">
      <div className="flex justify-between items-center gap-2">
        <span className="lab-heading">The café test</span>
        <button
          type="button"
          onClick={() => {
            clear();
            setWeight(initialWeight);
            setMessage("Original weight restored. The prompt is empty.");
          }}
        >
          Reset lab
        </button>
      </div>
      <div className="lab-chart grid gap-2">
        <div className="font-semibold">When does the café close?</div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="flex flex-wrap items-center gap-x-4"
        >
          <strong className="text-3xl text-[var(--lab-green)]">{time}</strong>
          <span className="text-sm">Source · {source}</span>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-2 font-semibold">
          <MessageCircle size={18} />
          Current chat
        </div>
        <div className="my-2 lab-caption">
          {corrected
            ? "“The new closing time is 8 pm.”"
            : "No correction in this chat."}
        </div>
        <div className="lab-controls">
          <button
            type="button"
            onClick={() => {
              setCorrected(true);
              setMessage(
                "The prompt changed. Check the weight, then start a fresh chat.",
              );
            }}
            disabled={corrected}
          >
            Correct to 8 pm
          </button>
          <button
            type="button"
            onClick={() => {
              clear();
              setMessage(
                "Fresh chat clears the prompt. The weight stays the same.",
              );
            }}
          >
            Fresh chat
          </button>
        </div>
      </div>
      <div className="border-y border-[var(--border)] py-4">
        <div className="flex items-center gap-2 font-semibold">
          <BookOpenText size={18} />
          External memory
        </div>
        <div className="my-2 lab-caption">
          A saved note says “Closes at 8 pm.”{" "}
          {retrieved
            ? "The app included it in the prompt."
            : "It’s outside the prompt."}
        </div>
        <button
          type="button"
          aria-pressed={retrieved}
          onClick={() => {
            setRetrieved(!retrieved);
            setMessage(
              retrieved
                ? "Note removed. Any chat correction still applies."
                : "The note is in the prompt. The weight stayed the same.",
            );
          }}
        >
          {retrieved ? "Remove from prompt" : "Retrieve note"}
        </button>
      </div>
      <div>
        <div className="flex flex-wrap justify-between items-center gap-1">
          <div className="flex items-center gap-2 font-semibold">
            <SlidersHorizontal size={18} />
            Model alone
          </div>
          <span className="font-mono text-sm">weight {weight.toFixed(2)}</span>
        </div>
        <div
          className="mt-3 mb-2 flex rounded-lg overflow-hidden h-5 bg-[var(--lab-green)]"
          aria-hidden="true"
        >
          <div
            className="bg-[var(--accent)]"
            style={{ width: 100 - eight + "%" }}
          />
        </div>
        <div className="flex justify-between gap-2 mb-3 text-sm font-semibold">
          <span className="accent">6 pm · {100 - eight}%</span>
          <span className="text-[var(--lab-green)]">8 pm · {eight}%</span>
        </div>
        <button
          type="button"
          disabled={eight >= 95}
          onClick={() => {
            const next = train(weight);
            setWeight(next);
            setMessage(
              next < 0
                ? "The weight changed. 6 pm still leads. Train once more."
                : "8 pm now leads. Try a fresh chat.",
            );
          }}
        >
          Train one step on 8 pm
        </button>
      </div>
      <div className="lab-output" role="status">
        {message}
      </div>
      <div className="lab-caption">
        This model follows a correction or note first. Otherwise it picks the
        likelier time. A real model may overlook a clue or sample a less likely
        answer.
      </div>
    </div>
  );
}
