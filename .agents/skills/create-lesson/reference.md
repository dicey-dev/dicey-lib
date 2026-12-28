# Technical reference for Dicey Library lessons

This example matches the exact types and validation rules in `src/lib/catalog.ts` and the explicit shelf registry in `library/index.ts`. Keep `library/index.ts` empty until the learner approves a real module.

## Directory layout

```text
library/
  index.ts
  probability/
    index.ts
    intuition/
      index.ts
      expected-value/
        Body.tsx
        index.ts
```

## Lesson body component

Start headings at `<h2>` because `src/app/library/[...path]/page.tsx` renders the lesson `<h1>` and surrounding sections automatically. Add `"use client"` whenever the body uses interactive state. Existing utility classes such as `panel` and `muted` adapt to light and dark mode automatically.

```tsx
// library/probability/intuition/expected-value/Body.tsx
"use client";
import { useState } from "react";

export function Body() {
  const [winChance, setWinChance] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const expected = (winChance / 100) * 12 - ((100 - winChance) / 100) * 4;

  return (
    <>
      <p>
        Imagine a friendly game where you win 12 points on a hit and lose 4
        points on a miss. Before dragging the slider, predict what win chance
        makes the game break even over many rounds.
      </p>

      <section className="panel my-6">
        <h2>Test the balance point</h2>
        <label className="block my-4">
          <span className="block font-medium">
            Chance of winning ({winChance}%)
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={winChance}
            onChange={(e) => setWinChance(Number(e.target.value))}
            className="w-full mt-2"
          />
        </label>
        <div
          aria-hidden="true"
          className="flex h-4 overflow-hidden rounded my-3"
        >
          <div className="bg-teal-600" style={{ width: winChance + "%" }} />
          <div className="bg-orange-500 flex-1" />
        </div>
        <p>
          Wins {winChance}% · Losses {100 - winChance}%
        </p>
        <p className="muted" aria-live="polite">
          Average gain per round is{" "}
          <strong>
            {expected >= 0 ? `+${expected.toFixed(1)}` : expected.toFixed(1)}
          </strong>{" "}
          points across a long run of plays.
        </p>
        <button
          type="button"
          className="accent mt-3 font-semibold"
          onClick={() => setRevealed((open) => !open)}
        >
          {revealed ? "Hide why" : "Check the intuition"}
        </button>
        {revealed && (
          <p className="mt-3">
            A 25% win chance balances one 12-point win against three 4-point
            losses on average over many rounds. Individual runs of four can look
            quite different.
          </p>
        )}
      </section>
    </>
  );
}
```

## Lesson export

```ts
// library/probability/intuition/expected-value/index.ts
import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const expectedValue: Lesson = {
  slug: "expected-value",
  title: "Expected value as a balance point",
  minutes: 8,
  Body,
  practice:
    "A raffle ticket costs 5 dollars, with a 1 in 20 chance of winning 80 dollars. Sketch the balance point over 20 tickets and decide what prize would make the game fair.",
  recall: {
    question:
      "Why can expected value be useful even when no single round can ever land on that exact number?",
    explanation:
      "Expected value measures the long-run average per trial. Even if every single round pays +12 or -4, repeating the game pulls the average payoff toward that weighted balance point.",
  },
  sources: [
    {
      title: "Seeing Theory — Basic Probability",
      url: "https://seeing-theory.brown.edu/basic-probability/index.html",
      note: "Interactive visual introduction to expectation and repeated trials from Brown University.",
    },
  ],
};
```

## Module, subject, and shelf registry

```ts
// library/probability/intuition/index.ts
import type { Module } from "@/lib/catalog";
import { expectedValue } from "./expected-value";

export const intuition: Module = {
  slug: "intuition",
  title: "Thinking in averages",
  goal: "Build a geometric and physical feel for long-run outcomes before working with formulas.",
  lessons: [expectedValue],
};
```

```ts
// library/probability/index.ts
import type { Subject } from "@/lib/catalog";
import { intuition } from "./intuition";

export const probability: Subject = {
  slug: "probability",
  title: "Probability",
  summary: "Reasoning clearly when outcomes are uncertain.",
  modules: [intuition],
};
```

```ts
// library/index.ts
import type { Subject } from "@/lib/catalog";
import { probability } from "./probability";

// Register reviewed subjects here, in shelf order.
export const library: Subject[] = [probability];
```

## Validation rules in `src/lib/catalog.ts`

- Every `slug` across subjects, modules, and lessons must match lowercase kebab-case and stay unique among siblings.
- Every `title`, `practice`, `recall.question`, `recall.explanation`, `source.title`, and `source.note` must contain non-whitespace text.
- Every subject needs a summary and at least one module. Every module needs a goal and at least one lesson.
- `minutes` must be an integer greater than or equal to 1.
- `sources` must hold at least one item and every `url` must be unique within the lesson and use HTTPS.
