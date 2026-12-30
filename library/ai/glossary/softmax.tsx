"use client";

import { useState } from "react";
import { Term } from "@/components/term";
import { computeSoftmax } from "./softmax-model";

const TOKENS = [
  { key: "robot", label: "robot", color: "var(--accent)" },
  { key: "baker", label: "baker", color: "var(--lab-green)" },
  { key: "otter", label: "otter", color: "var(--lab-blue)" },
] as const;

type Preset = {
  name: string;
  scores: [number, number, number];
  temp: number;
};

const PRESETS: Preset[] = [
  { name: "Default (50/30/20)", scores: [2.0, 1.5, 1.1], temp: 1 },
  { name: "All negative", scores: [-1.0, -1.5, -2.5], temp: 1 },
  { name: "Sharp (T = 0.5)", scores: [2.0, 1.5, 1.1], temp: 0.5 },
  { name: "Flat (T = 2.5)", scores: [2.0, 1.5, 1.1], temp: 2.5 },
];

export function SoftmaxBody() {
  const [scores, setScores] = useState<[number, number, number]>([
    2.0, 1.5, 1.1,
  ]);
  const [temp, setTemp] = useState(1);

  const { rawWeights, rawSum, probs } = computeSoftmax(scores, temp);
  const maxWeight = Math.max(...rawWeights, 1);
  const topIndex = probs.indexOf(Math.max(...probs));

  const setScore = (index: number, value: number) => {
    setScores((prev) => {
      const next: [number, number, number] = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <>
      <p>
        A language model outputs one raw score, or <Term id="logit">logit</Term>
        , for every token in its vocabulary. Those scores can be negative or
        huge and rarely sum to 1.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Choose “All negative”. Can negative scores still turn into positive
        probabilities that add up to 100%?
      </p>

      <section
        className="ai-lab grid gap-5"
        aria-label="Interactive softmax explorer"
      >
        <div className="lab-controls">
          {PRESETS.map((preset) => {
            const active =
              preset.temp === temp &&
              preset.scores.every((v, i) => v === scores[i]);
            return (
              <button
                key={preset.name}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setScores([...preset.scores]);
                  setTemp(preset.temp);
                }}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3">
          {TOKENS.map((token, i) => (
            <label key={token.key} className="block text-sm font-semibold">
              <span>
                “{token.label}” raw score ·{" "}
                {scores[i] >= 0 ? `+${scores[i].toFixed(1)}` : scores[i].toFixed(1)}
              </span>
              <input
                type="range"
                min={-3}
                max={4}
                step={0.1}
                value={scores[i]}
                aria-valuetext={scores[i].toFixed(1)}
                onChange={(e) => setScore(i, Number(e.target.value))}
                className="mt-1 block w-full"
              />
            </label>
          ))}
          <label className="block text-sm font-semibold">
            <span>Temperature (T) · {temp.toFixed(2)}</span>
            <input
              type="range"
              min={0.25}
              max={3}
              step={0.25}
              value={temp}
              aria-valuetext={temp.toFixed(2)}
              onChange={(e) => setTemp(Number(e.target.value))}
              className="mt-1 block w-full"
            />
          </label>
        </div>

        <div className="lab-chart grid gap-4">
          <p className="lab-heading">From raw scores to probabilities</p>
          <div className="grid gap-3">
            {TOKENS.map((token, i) => {
              const pct = probs[i] * 100;
              const weightPct = Math.max(4, (rawWeights[i] / maxWeight) * 100);
              return (
                <div key={token.key} className="grid gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <strong>“{token.label}”</strong>
                    <span className="muted">
                      score {scores[i].toFixed(1)} → e^(s/T) ≈{" "}
                      {rawWeights[i] >= 100
                        ? rawWeights[i].toFixed(0)
                        : rawWeights[i].toFixed(2)}{" "}
                      → <strong>{Math.round(pct)}%</strong>
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="grid gap-1"
                  >
                    <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${weightPct}%`,
                          background: `color-mix(in srgb, ${token.color} 45%, transparent)`,
                        }}
                      />
                    </div>
                    <div className="h-3.5 rounded-full bg-[var(--border)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(pct, 1)}%`,
                          background: token.color,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <ul className="lab-legend" aria-label="Softmax bars key">
            <li>
              <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
                <rect
                  x="0"
                  y="3"
                  width="16"
                  height="4"
                  rx="2"
                  fill="var(--accent)"
                  fillOpacity="0.45"
                />
              </svg>
              Positive weight e^(score / T)
            </li>
            <li>
              <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
                <rect
                  x="0"
                  y="1"
                  width="16"
                  height="8"
                  rx="4"
                  fill="var(--accent)"
                />
              </svg>
              Final probability (adds to 100%)
            </li>
          </ul>
        </div>

        <div role="status" className="lab-output text-sm">
          Sum of weights ·{" "}
          <strong>
            {rawSum >= 1000 ? rawSum.toExponential(2) : rawSum.toFixed(2)}
          </strong>{" "}
          · Leader ·{" "}
          <strong>
            “{TOKENS[topIndex].label}” ({Math.round(probs[topIndex] * 100)}%)
          </strong>
        </div>
      </section>

      <h2>Two steps inside softmax</h2>
      <pre>
        <code>{`weight = e^(score / T)
chance = weight / Σ weight`}</code>
      </pre>
      <ul>
        <li>
          <strong>Exponentiate (e^x).</strong> Raising <em>e</em> to any real
          number gives a positive weight, even for negative scores, and widens
          gaps between higher and lower scores.
        </li>
        <li>
          <strong>Normalize (divide by Σ).</strong> Dividing every weight by the
          total turns them into shares that add up to 100%.
        </li>
        <li>
          <strong>Scale by temperature (T).</strong> Small <em>T</em> exaggerates
          the lead, while large <em>T</em> flattens the bars toward even odds.
        </li>
      </ul>
      <details>
        <summary>Work the default example</summary>
        <p>
          At T = 1, scores 2.0, 1.5 and 1.1 produce weights e^2.0 ≈ 7.39, e^1.5
          ≈ 4.48 and e^1.1 ≈ 3.00. Their sum is 14.87. Dividing each weight by
          14.87 gives roughly 50%, 30% and 20%.
        </p>
      </details>
    </>
  );
}
