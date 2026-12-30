"use client";
import { useState } from "react";

export function Deeper() {
  const [wait, setWait] = useState(3);
  const a = 12 + wait;
  return (
    <>
      <p>
        The bridge route takes 12 minutes by bike, plus any wait for boats.
        The detour takes 20 minutes.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>How long must you wait before the detour
        is faster?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Route costs">
        <label className="font-semibold">
          Bridge wait · {wait} min
          <input
            type="range"
            min={0}
            max={18}
            value={wait}
            onChange={(e) => setWait(+e.target.value)}
            className="block w-full mt-2"
          />
        </label>
        {[
          [a, "A · Bridge"],
          [20, "B · Detour"],
        ].map(([duration, name], i) => (
          <div key={name}>
            <div className="flex justify-between gap-3 mb-2">
              <span>{name}</span>
              <strong>{duration} min</strong>
            </div>
            <div
              className="flex h-5 rounded-md bg-[var(--faint)] overflow-hidden"
              aria-hidden="true"
            >
              <div
                className="bg-[var(--lab-green)]"
                style={{ width: ((i === 0 ? 12 : 20) / 30) * 100 + "%" }}
              />
              {i === 0 && (
                <div
                  className="bg-[var(--accent)]"
                  style={{ width: (wait / 30) * 100 + "%" }}
                />
              )}
            </div>
          </div>
        ))}
        <ul className="lab-legend" aria-label="Route time key">
          <li>
            <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
              <rect width="14" height="12" rx="3" fill="var(--lab-green)" />
            </svg>
            Riding
          </li>
          <li>
            <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
              <rect width="14" height="12" rx="3" fill="var(--accent)" />
            </svg>
            Waiting
          </li>
        </ul>
        <div role="status" className="lab-output">
          {a === 20
            ? "Both routes take 20 minutes."
            : (a < 20 ? "A" : "B") + " wins by " + Math.abs(a - 20) + " min."}
        </div>
      </section>

      <h2>Count minutes on each road</h2>
      <p>
        At 8 minutes of waiting, the routes tie. Any longer and the detour wins.
      </p>
      <ul>
        <li>
          <strong>Nodes</strong> are junctions. <strong>Edges</strong> are the
          roads between them.
        </li>
        <li>
          Each edge has a <strong>cost</strong>. Here it includes riding and
          waiting time.
        </li>
        <li>Search picks the route with the lowest total cost.</li>
      </ul>
      <h2>Check the estimate</h2>
      <p>
        A model predicts a 4-minute wait. The courier takes the bridge and waits
        13 minutes. Did search pick the wrong route?
      </p>
      <details>
        <summary>Trace the decision</summary>
        <p>
          Search correctly chose 12 + 4 = 16 minutes over 20. The trip took 12 +
          13 = 25 minutes. Check the wait predictor first.
        </p>
      </details>
      <p>
        Try unequal road costs in{" "}
        <a href="https://www.redblobgames.com/pathfinding/a-star/introduction.html">
          Red Blob Games’ pathfinding guide
        </a>
        . Compare breadth-first search with Dijkstra’s algorithm.
      </p>
    </>
  );
}
