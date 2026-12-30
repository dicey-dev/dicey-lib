"use client";

import { useId, useState } from "react";
import {
  gradient,
  heldOutTrip,
  LEARNING_RATE,
  meanSquaredError,
  predict,
  START_WEIGHT,
  train,
  trainingTrips,
} from "./model";

const MAX_WEIGHT = 6;
const x = (km: number) => 38 + km * 39;
const y = (minutes: number) => 196 - minutes * 5;
const bowlX = (weight: number) => 38 + weight * 41;
const bowlY = (error: number) => 196 - error;
const bowl = Array.from({ length: 61 }, (_, i) => i / 10)
  .map((w, i) => `${i ? "L" : "M"}${bowlX(w)},${bowlY(meanSquaredError(w))}`)
  .join(" ");
const label = { fill: "var(--ink)", fontSize: 15 };

export function Experiment() {
  const id = useId();
  const [weight, setWeight] = useState(START_WEIGHT);
  const [steps, setSteps] = useState(0);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState(
    "The line sits below every dot. All five estimates are low.",
  );
  const error = meanSquaredError(weight);
  const slope = gradient(weight);
  const heldOutGuess = predict(weight, heldOutTrip.km);

  function takeSteps(count: number) {
    const next = train(weight, count);
    const settled = Math.abs(next - weight) < 0.005;
    setWeight(next);
    setSteps(steps + count);
    setMessage(
      settled
        ? "The weight has settled. No straight line fits all five rides exactly."
        : `The weight moved ${next > weight ? "up" : "down"} from ${weight.toFixed(2)} to ${next.toFixed(2)}. Loss fell from ${error.toFixed(1)} to ${meanSquaredError(next).toFixed(1)}.`,
    );
  }

  function moveWeight(next: number) {
    const nextError = meanSquaredError(next);
    setWeight(next);
    setMessage(
      `At ${next.toFixed(2)} min/km, loss ${nextError < error ? "fell" : "rose"} to ${nextError.toFixed(1)}.`,
    );
  }

  function reset() {
    setWeight(START_WEIGHT);
    setSteps(0);
    setChecked(false);
    setMessage("Back to the untrained weight of 1.50 minutes per km.");
  }

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
        <figure className="lab-chart m-0 min-w-0">
          <figcaption className="mb-2 font-semibold">
            Trips and predictions
          </figcaption>
          <svg
            viewBox="0 0 300 236"
            className="block h-auto w-full"
            role="img"
            aria-label={`Scatter plot of five training trips. The prediction line rises ${weight.toFixed(2)} minutes per kilometre.${checked ? ` The held-out 6 km trip took ${heldOutTrip.minutes} minutes and the line predicts ${heldOutGuess.toFixed(1)}.` : ""}`}
          >
            {[0, 10, 20, 30].map((tick) => (
              <g key={tick}>
                <line
                  x1={38}
                  x2={288}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--border)"
                />
                <text x={31} y={y(tick) + 4} textAnchor="end" {...label}>
                  {tick}
                </text>
              </g>
            ))}
            {[1, 2, 3, 4, 5, 6].map((tick) => (
              <text
                key={tick}
                x={x(tick)}
                y={213}
                textAnchor="middle"
                {...label}
              >
                {tick}
              </text>
            ))}
            <text x={38} y={12} {...label}>
              minutes
            </text>
            <text x={288} y={231} textAnchor="end" {...label}>
              kilometres
            </text>
            {trainingTrips.map((t) => (
              <line
                key={t.km}
                x1={x(t.km)}
                x2={x(t.km)}
                y1={y(t.minutes)}
                y2={y(predict(weight, t.km))}
                stroke="var(--accent)"
                strokeWidth={2}
                strokeDasharray="3 3"
              />
            ))}
            <line
              x1={x(0)}
              y1={y(0)}
              x2={x(6)}
              y2={y(predict(weight, 6))}
              stroke="var(--accent)"
              strokeWidth={3}
              strokeLinecap="round"
            />
            {trainingTrips.map((t) => (
              <circle
                key={t.km}
                cx={x(t.km)}
                cy={y(t.minutes)}
                r={6}
                fill="var(--lab-blue)"
                stroke="var(--surface)"
                strokeWidth={2}
              />
            ))}
            {checked && (
              <g stroke="var(--lab-green)" strokeWidth={2.5}>
                <line
                  x1={x(6)}
                  x2={x(6)}
                  y1={y(heldOutTrip.minutes)}
                  y2={y(heldOutGuess)}
                  strokeDasharray="3 3"
                />
                <path
                  d={`M${x(6)} ${y(heldOutTrip.minutes) - 8}l8 8l-8 8l-8 -8z`}
                  fill="var(--surface)"
                />
              </g>
            )}
          </svg>
          <ul className="lab-legend" aria-label="Trips chart key">
            <li>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <circle
                  cx="7"
                  cy="7"
                  r="5"
                  fill="var(--lab-blue)"
                  stroke="var(--surface)"
                  strokeWidth="1.5"
                />
              </svg>
              Training trip
            </li>
            <li>
              <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                <line
                  x1="1"
                  y1="7"
                  x2="17"
                  y2="7"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              Prediction
            </li>
            <li>
              <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                <line
                  x1="1"
                  y1="7"
                  x2="17"
                  y2="7"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
              </svg>
              Miss
            </li>
            {checked && (
              <li>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <path
                    d="M7 1.5l5.5 5.5L7 12.5 1.5 7z"
                    fill="var(--surface)"
                    stroke="var(--lab-green)"
                    strokeWidth="2"
                  />
                </svg>
                Held-out trip
              </li>
            )}
          </ul>
        </figure>
        <figure className="lab-chart m-0 min-w-0">
          <figcaption className="mb-2 font-semibold">
            Loss at each weight
          </figcaption>
          <svg
            viewBox="0 0 300 236"
            className="block h-auto w-full"
            role="img"
            aria-label={`Error curve shaped like a bowl. The current weight ${weight.toFixed(2)} has average squared error ${error.toFixed(1)}. The lowest point is near 3.95.`}
          >
            {[0, 50, 100, 150].map((tick) => (
              <g key={tick}>
                <line
                  x1={38}
                  x2={288}
                  y1={bowlY(tick)}
                  y2={bowlY(tick)}
                  stroke="var(--border)"
                />
                <text x={31} y={bowlY(tick) + 4} textAnchor="end" {...label}>
                  {tick}
                </text>
              </g>
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
              <text
                key={tick}
                x={bowlX(tick)}
                y={213}
                textAnchor="middle"
                {...label}
              >
                {tick}
              </text>
            ))}
            <text x={288} y={12} textAnchor="end" {...label}>
              average squared error
            </text>
            <text x={288} y={231} textAnchor="end" {...label}>
              minutes per km
            </text>
            <path
              d={bowl}
              fill="none"
              stroke="var(--lab-blue)"
              strokeWidth={2.5}
            />
            <line
              x1={bowlX(weight)}
              x2={bowlX(weight)}
              y1={bowlY(error)}
              y2={196}
              stroke="var(--accent)"
              strokeWidth={2}
              strokeDasharray="3 3"
            />
            <circle
              cx={bowlX(weight)}
              cy={bowlY(error)}
              r={7}
              fill="var(--accent)"
              stroke="var(--surface)"
              strokeWidth={2}
            />
          </svg>
          <ul className="lab-legend" aria-label="Loss chart key">
            <li>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <circle
                  cx="7"
                  cy="7"
                  r="5"
                  fill="var(--accent)"
                  stroke="var(--surface)"
                  strokeWidth="1.5"
                />
              </svg>
              Current weight
            </li>
            <li>
              <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                <path
                  d="M1 3Q9 13 17 5"
                  fill="none"
                  stroke="var(--lab-blue)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              Error curve
            </li>
          </ul>
        </figure>
      </div>

      <div>
        <label
          htmlFor={id}
          className="flex flex-wrap justify-between gap-x-4 font-semibold"
        >
          <span>Weight</span>
          <span className="tabular-nums">
            {weight.toFixed(2)} minutes per km
          </span>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={MAX_WEIGHT}
          step={0.05}
          value={weight}
          aria-valuetext={`${weight.toFixed(2)} minutes per kilometre`}
          onChange={(e) => moveWeight(Number(e.target.value))}
          className="w-full"
        />
      </div>
      <div className="lab-controls">
        <button type="button" onClick={() => takeSteps(1)}>
          Take one training step
        </button>
        <button type="button" onClick={() => takeSteps(10)}>
          Take 10 steps
        </button>
        <button
          type="button"
          aria-pressed={checked}
          onClick={() => setChecked(!checked)}
        >
          Check held-out trip
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="lab-output" role="status">
        <p className="m-0">{message}</p>
        {checked && (
          <p className="m-0 mt-2">
            The held-out 6 km trip took {heldOutTrip.minutes} minutes. The model
            predicts {heldOutGuess.toFixed(1)}, a miss of{" "}
            {Math.abs(heldOutGuess - heldOutTrip.minutes).toFixed(1)}. This trip
            stayed out of training.
          </p>
        )}
      </div>
      <p className="lab-caption m-0 tabular-nums">
        Steps {steps} · Loss {error.toFixed(1)} · Slope {slope.toFixed(1)}
        <br />
        Next weight = weight − {LEARNING_RATE} × slope
      </p>
    </div>
  );
}
