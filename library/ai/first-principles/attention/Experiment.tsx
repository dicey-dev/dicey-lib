"use client";

import { useState } from "react";
import {
  attention,
  BANK,
  endings,
  riverShare,
  sentence,
  type Ending,
} from "./model";

const ROW = 48;
const middle = (i: number) => i * ROW + ROW / 2;
const percent = (p: number) => `${Math.round(p * 100)}%`;

function explain(tokens: string[], focus: number, share: number | null) {
  if (focus === BANK)
    return "Both endings are blocked at “bank”. Try Next token twice.";
  if (focus < BANK)
    return `“${tokens[focus]}” can use itself${focus ? " and the words before it" : ""}. It has not met “bank” yet.`;
  if (share === 0.5)
    return "“to” can see “bank”. The clue is still blocked. Step once more.";
  return `At “${tokens[focus]}”, the clues point to ${share! > 0.5 ? "a riverbank" : "a bank that lends money"}.`;
}

export function Experiment() {
  const [ending, setEnding] = useState<Ending>("river");
  const [focus, setFocus] = useState(BANK);
  const tokens = sentence(ending);
  const weights = attention(tokens, focus);
  const share = riverShare(tokens, focus);
  const last = tokens.length - 1;

  return (
    <div className="grid gap-4">
      <div>
        <p className="m-0 mb-2 font-semibold">We reached the bank to…</p>
        <div className="lab-controls" role="group" aria-label="Sentence ending">
          {(Object.keys(endings) as Ending[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={ending === key}
              onClick={() => setEnding(key)}
            >
              {endings[key].join(" ")}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-chart min-w-0">
        <p className="m-0 mb-2 font-semibold">
          Where “{tokens[focus]}” can look
        </p>
        <div className="grid grid-cols-[2rem_minmax(0,1fr)]">
          <svg
            aria-hidden="true"
            viewBox={`0 0 32 ${ROW * tokens.length}`}
            width={32}
            height={ROW * tokens.length}
            fill="none"
          >
            {weights.map((weight, i) => {
              if (weight === null || i === focus) return null;
              const bend = 32 - Math.min(30, 12 + (focus - i) * 4);
              return (
                <path
                  key={i}
                  d={`M31 ${middle(focus)}C${bend - 6} ${middle(focus)} ${bend - 6} ${middle(i)} 31 ${middle(i)}`}
                  stroke="var(--lab-blue)"
                  strokeWidth={1 + weight * 8}
                  opacity={0.75}
                />
              );
            })}
            <circle cx={27} cy={middle(focus)} r={5} fill="var(--accent)" />
          </svg>
          <ol className="m-0 list-none p-0">
            {tokens.map((token, i) => {
              const weight = weights[i];
              return (
                <li
                  key={i}
                  className="m-0 grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-2 p-0"
                  style={{ height: ROW }}
                >
                  <button
                    type="button"
                    aria-pressed={i === focus}
                    aria-label={`Focus on ${token}`}
                    style={{ width: "100%", minHeight: 40, padding: "4px 6px" }}
                    onClick={() => setFocus(i)}
                  >
                    {token}
                  </button>
                  {weight === null ? (
                    <span
                      className="rounded border border-dashed px-2 py-1 text-sm text-(--muted)"
                      style={{
                        borderColor: "var(--muted)",
                        background:
                          "repeating-linear-gradient(135deg, transparent 0 6px, var(--border) 6px 7px)",
                      }}
                    >
                      <span className="bg-(--surface) px-1">blocked</span>
                    </span>
                  ) : (
                    <span className="grid grid-cols-[minmax(0,1fr)_2.5rem] items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-3 overflow-hidden rounded bg-(--border)"
                      >
                        <span
                          className="block h-full rounded bg-(--lab-blue) motion-safe:transition-[width] motion-safe:duration-300"
                          style={{ width: `${weight * 100}%` }}
                        />
                      </span>
                      <span className="text-right text-sm tabular-nums">
                        {percent(weight)}
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div
          className="mt-4 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="m-0 mb-2 font-semibold">Clues gathered here</p>
          {share === null ? (
            <p className="m-0 text-sm">No river or money clue yet</p>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="flex h-4 overflow-hidden rounded"
              >
                <span
                  className="block bg-(--lab-green) motion-safe:transition-[width] motion-safe:duration-300"
                  style={{ width: `${share * 100}%` }}
                />
                <span className="block flex-1 bg-(--accent)" />
              </div>
              <p className="m-0 mt-1 flex justify-between text-sm tabular-nums">
                <span>River {percent(share)}</span>
                <span>Money {percent(1 - share)}</span>
              </p>
            </>
          )}
        </div>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0">{explain(tokens, focus, share)}</p>
      </div>
      <div className="lab-controls">
        <button
          type="button"
          aria-disabled={focus === 0}
          style={focus === 0 ? { opacity: 0.5 } : undefined}
          onClick={() => setFocus(Math.max(0, focus - 1))}
        >
          Previous token
        </button>
        <button
          type="button"
          aria-disabled={focus === last}
          style={focus === last ? { opacity: 0.5 } : undefined}
          onClick={() => setFocus(Math.min(last, focus + 1))}
        >
          Next token
        </button>
        <button
          type="button"
          onClick={() => {
            setEnding("river");
            setFocus(BANK);
          }}
        >
          Reset
        </button>
      </div>

      <div className="grid gap-1 text-sm">
        <p className="m-0">
          <strong>Query</strong> · What does this token need?
        </p>
        <p className="m-0">
          <strong>Key</strong> · What does each token offer?
        </p>
        <p className="m-0">
          <strong>Value</strong> · What information passes through?
        </p>
      </div>
      <p className="lab-caption m-0">
        Bars beside words show attention weights. The lower bar shows the
        resulting mix of clues. This example uses invented scores and one token
        per word.
      </p>
    </div>
  );
}
