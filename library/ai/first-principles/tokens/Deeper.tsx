"use client";
import { useState } from "react";

const snippet = `from collections import Counter

text = "a b a b a c".split()
pairs = list(zip(text, text[1:]))
counts = Counter(y for x, y in pairs if x == "a")
print(counts)
print(counts["b"] / counts.total())`;

export function Deeper() {
  const [text, setText] = useState("a b a b a c");
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  const outcomes = tokens.slice(1).filter((_, i) => tokens[i] === "a");
  const entries = Array.from(new Set(outcomes));
  return (
    <>
      <p>
        Read <code>a b a b a c</code> as six tokens. After <strong>a</strong>,
        we see <strong>b</strong> twice and <strong>c</strong> once. That puts
        the chance of b at 2 in 3.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>What happens to the chance of b if you add
        another “a c” pair?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Count token pairs">
        <label className="font-semibold">
          Training text
          <input
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--paper)] p-3 font-mono font-normal text-[var(--ink)]"
            maxLength={96}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <div className="lab-caption">
          Use lowercase a and spaces between tokens. Limit 96 characters.
        </div>
        <div className="lab-chart flex flex-wrap gap-2">
          {outcomes.map((token, i) => (
            <span
              key={i}
              className="max-w-full rounded bg-[var(--surface)] px-2 py-1 font-mono"
            >
              a → {token}
            </span>
          ))}
          {outcomes.length === 0 && (
            <span>No complete pair begins with a.</span>
          )}
        </div>
        <div role="status" className="grid gap-2">
          {entries.map((token) => {
            const n = outcomes.filter((x) => x === token).length;
            const pct = (n / outcomes.length) * 100;
            return (
              <div key={token}>
                <div className="flex flex-wrap gap-2 justify-between">
                  <strong>{token}</strong>{" "}
                  <span>
                    {n} / {outcomes.length} ≈ {+pct.toFixed(1)}%
                  </span>
                </div>
                <div
                  className="rounded h-3 bg-[var(--border)] overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded bg-[var(--lab-green)]"
                    style={{ width: pct + "%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="lab-controls">
          <button type="button" onClick={() => setText("a b a b a c a c")}>
            Add a second c pair
          </button>
          <button type="button" onClick={() => setText("a b a b a c a")}>
            End on a
          </button>
          <button type="button" onClick={() => setText("a b a b a c")}>
            Reset
          </button>
        </div>
      </section>

      <h2>Count complete pairs</h2>
      <p>
        Adding “a c” drops the chance of b to 2 in 4. Try{" "}
        <strong>End on a</strong>. The last a has no partner, so it adds nothing
        to the count.
      </p>
      <p>
        Some tokenizers add an end token. That gives the model a way to learn
        when to stop.
      </p>
      <h2>Try it in Python</h2>
      <p>
        In Python 3.10 or later, <code>zip</code> pairs each token with its
        neighbour. <code>Counter</code> tallies what follows a.
      </p>
      <pre>
        <code>{snippet}</code>
      </pre>
      <p>
        Try <code>red a b blue a c red a b</code>. Can this model tell “red a”
        from “blue a”?
      </p>
      <details>
        <summary>Check the prediction</summary>
        <p>
          It sees only a, so b gets 2 in 3 either way. Count two tokens of
          context and the pattern appears. In this sample, “red a” always leads
          to b and “blue a” to c.
        </p>
      </details>
      <p>
        Explore{" "}
        <a href="https://docs.python.org/3/library/collections.html#collections.Counter">
          Python’s Counter examples
        </a>{" "}
        or see how{" "}
        <a href="https://huggingface.co/learn/llm-course/en/chapter2/4">
          Hugging Face tokenizers
        </a>{" "}
        split text.
      </p>
    </>
  );
}
