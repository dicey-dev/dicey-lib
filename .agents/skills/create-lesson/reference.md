# Dicey Library lesson reference

Use `src/lib/catalog.ts` for the data contract, `src/app/library/[...path]/page.tsx` for reader behavior and `src/app/globals.css` for styling.

## Files and progress

```text
library/
  index.ts
  probability/
    index.ts
    glossary/           # optional subject jargon & visual concept pages
      index.ts
    intuition/
      index.ts
      expected-value/
        Body.tsx
        Deeper.tsx      # optional
        index.ts
```

Folder names match slugs. Here the progress key is `probability/intuition/expected-value`. The optional deep dive uses the same lesson path with `/deeper` appended. Subject glossary routes live at `/library/<subject>/glossary` and `/library/<subject>/glossary/<term-slug>` (so `"glossary"` is reserved and cannot be used as a module slug).

## Lesson body

The reader supplies the page `<h1>` and wraps both lesson and deep-dive bodies in `.prose`. Start headings at `<h2>`. Return a fragment so the prediction and prose lists are direct children of `.prose`, where the reader applies their spacing and markers.

Put `"use client"` in the component that uses state or handlers. For a larger visual, move that component into `Experiment.tsx`. Use theme variables and pair colour with text.

```tsx
// library/probability/intuition/expected-value/Body.tsx
"use client";
import { useState } from "react";

export function Body() {
  const [chance, setChance] = useState(50);
  const average = (chance * 12 - (100 - chance) * 4) / 100;

  return (
    <>
      <p>You gain 12 points on a win and lose 4 on a miss.</p>
      <p className="prediction">
        <strong>Predict first</strong>
        What win rate would let you break even over many rounds?
      </p>

      <section className="panel my-6" aria-label="Win rate experiment">
        <label className="block">
          Win rate · {chance}%
          <input
            className="block w-full my-3 accent-[var(--accent)]"
            type="range"
            min={0}
            max={100}
            value={chance}
            aria-valuetext={chance + "%"}
            onChange={(event) => setChance(Number(event.target.value))}
          />
        </label>
        <div aria-hidden="true" className="flex h-4 rounded overflow-hidden">
          <div className="bg-[var(--accent)]" style={{ width: chance + "%" }} />
          <div className="flex-1 bg-[var(--border)]" />
        </div>
        <p className="muted">Wins {chance}% · Misses {100 - chance}%</p>
        <div role="status">
          Average per round · <strong>{average.toFixed(2)} points</strong>
        </div>
      </section>

      <h2>Why 25% breaks even</h2>
      <ol>
        <li><strong>Wins.</strong> A quarter of 12 gives 3 points per round.</li>
        <li><strong>Misses.</strong> Three quarters of −4 gives −3 points.</li>
        <li><strong>Total.</strong> The two contributions add up to zero.</li>
      </ol>
      <p>
        This long-run average is the <strong>expected value</strong>.
        A 50% win rate would put you ahead because one win covers three misses.
      </p>
    </>
  );
}
```

## Inline jargon and glossary

Use `<Term>` from `@/components/term` to highlight domain jargon in lesson, deep-dive and glossary bodies. The reader wraps `.prose` in `GlossaryProvider` with the current subject's `glossary` entries.

```tsx
import { Term } from "@/components/term";

<p>
  Run <Term id="softmax">softmax</Term> on each <Term id="logit">logit</Term> to
  get next-token probabilities.
</p>
```

Define each subject's terms once in `library/<subject>/glossary/index.ts` and pass `glossary` on the `Subject` object. Choose the lightest visual destination that fits:

- **Hover/tap card only** — omit `lesson` and `Body` when a 1–2 sentence `summary` (plus optional `formula`) is enough.
- **Link to a visual lesson** — set `lesson: "<module>/<lesson>"` (or `"<module>/<lesson>/deeper"`). The reader auto-fills the lesson title and hides the link when the learner is already on that page.
- **Dedicated visual concept page** — provide a `Body` component when a recurring concept needs its own interactive visual at `/library/<subject>/glossary/<slug>` (see `library/ai/glossary/softmax.tsx`). Clicking through preserves a safe `?from=` return link back to the lesson.

```ts
// library/probability/glossary/index.ts
import type { TermDefinition } from "@/lib/catalog";

export const probabilityGlossary: TermDefinition[] = [
  {
    slug: "expected-value",
    term: "Expected value",
    summary:
      "The long-run average outcome found by weighting each result by its probability and adding them up.",
    formula: "E[X] = Σ pᵢ × xᵢ",
    lesson: "intuition/expected-value",
  },
];
```

## Optional deep dive

Keep the main lesson complete on its own. The reader supplies the dive title and return link. Include a `takeaway` on the lesson because the reader places the dive link inside that section.

```tsx
// library/probability/intuition/expected-value/Deeper.tsx
export function Deeper() {
  return (
    <>
      <p>Two games break even on average. You have 10 points to spare.</p>
      <ul>
        <li><strong>Game A.</strong> A fair coin gives you +4 or −4.</li>
        <li><strong>Game B.</strong> A fair coin gives you +40 or −40.</li>
      </ul>
      <p className="prediction">
        <strong>Predict first</strong>
        Which game could wipe out your 10 points in one round?
      </p>
      <details>
        <summary>Compare the losses</summary>
        <p>Only game B can cost you more than 10 points. Equal averages can hide very different risks.</p>
      </details>
    </>
  );
}
```

## Lesson export

The reader renders `practice`, `solution`, `takeaway`, recall text and source notes as strings. Put rich formatting in the body. Only the solution paragraph preserves explicit line breaks through `white-space: pre-line`.

```ts
// library/probability/intuition/expected-value/index.ts
import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const expectedValue: Lesson = {
  slug: "expected-value",
  title: "When does a game break even?",
  minutes: 8,
  Body,
  takeaway: "Weight each outcome by its probability and add the results to find the long-run average.",
  dive: { title: "Same average, different risks", minutes: 2, Body: Deeper },
  practice: "A $5 raffle ticket has a 1 in 20 chance of winning $80. What prize would make the ticket break even?",
  solution: "The average payout is $80 ÷ 20 = $4. After the ticket price, you lose $1 on average.\n\nTo cover $5 per ticket, the prize must be 20 × $5 = $100.",
  recall: {
    question: "How can a game have an expected value of zero if every round wins or loses points?",
    explanation: "The gains and losses can cancel when you weight each by its probability.",
  },
  sources: [
    {
      title: "Seeing Theory — Basic Probability",
      url: "https://seeing-theory.brown.edu/basic-probability/index.html",
      note: "Roll the die in the Expectation section and watch the running average.",
    },
  ],
};
```

## Register in reading order

```ts
// library/probability/intuition/index.ts
import type { Module } from "@/lib/catalog";
import { expectedValue } from "./expected-value";

export const intuition: Module = {
  slug: "intuition",
  title: "Thinking in averages",
  goal: "Use the odds and payouts to find a fair price.",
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
  summary: "Make decisions when outcomes are uncertain.",
  modules: [intuition],
};
```

In `library/index.ts`, import `probability` from `"./probability"` and add it to the existing `library` array in shelf order. Preserve other entries. Subjects can also supply a `cover` path and a `Roadmap` component for optional next projects.

## Catalog checks

- Each entry needs a nonblank title and a lowercase kebab-case slug unique among siblings.
- Subjects need a nonblank summary and at least one module. Modules need a nonblank goal and at least one lesson.
- Lessons and dives need a `Body` component and positive whole minutes. A dive also needs a nonblank title.
- Lessons require nonblank `practice`, `recall.question` and `recall.explanation`. The fields `takeaway`, `solution` and `dive` are optional.
- Include at least one source with a nonblank title and note. Each URL must use HTTPS and be unique within the lesson.
- Do not use `"glossary"` as a module slug. Any `Subject.glossary` entry needs a unique kebab-case slug, nonblank `term` and `summary`, and a valid `lesson` path if set.
