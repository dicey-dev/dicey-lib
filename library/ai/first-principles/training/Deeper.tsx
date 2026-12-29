"use client";
import { useState } from "react";
import { gradient, meanSquaredError, trainingTrips } from "./model";

export function Deeper() {
  const [weight, setWeight] = useState(3);
  const slope = gradient(weight);
  const next = weight - 0.02 * slope;
  const loss = meanSquaredError(weight);
  return (
    <>
      <p>
        One ride took 7 minutes over 2 km. At 3 minutes per kilometre, the
        prediction is 6 minutes. The error is −1.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>If the weight rises a little, will this
        ride’s squared error rise or fall?
      </p>
      <h2>Find one ride’s slope</h2>
      <p>
        A small increase brings the prediction closer to 7, so the slope is
        negative. The <strong>chain rule</strong> gives its size by multiplying
        two rates of change.
      </p>
      <ol>
        <li>
          Squared error changes with error at a rate of{" "}
          <strong>2 × error</strong>.
        </li>
        <li>
          Error changes with weight at a rate equal to the{" "}
          <strong>distance</strong>.
        </li>
      </ol>
      <pre>2 × error × distance{"\n"}2 × (−1) × 2 = −4</pre>
      <h2>Average the slopes</h2>
      <p>Move the slider until the five slopes nearly cancel.</p>
      <section className="ai-lab grid gap-4" aria-label="Gradient calculator">
        <label className="font-semibold">
          Weight · {weight.toFixed(2)} min/km
          <input
            className="mt-2 w-full block"
            type="range"
            min="1"
            max="6"
            step=".05"
            value={weight}
            onChange={(e) => setWeight(+e.target.value)}
          />
        </label>
        <table className="w-full text-right text-sm tabular-nums">
          <thead>
            <tr>
              <th className="text-left">Trip</th>
              <th>Error</th>
              <th>2 × error × km</th>
            </tr>
          </thead>
          <tbody>
            {trainingTrips.map(({ km, minutes }) => {
              const err = weight * km - minutes;
              return (
                <tr key={km} className="border-b border-[var(--border)]">
                  <th className="py-2 text-left">{km} km</th>
                  <td>{err.toFixed(2)}</td>
                  <td>{(2 * err * km).toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div role="status" className="lab-output">
          <div>Mean slope {slope.toFixed(2)}</div>
          <div>Next weight {next.toFixed(3)}</div>
          <div>
            Loss {loss.toFixed(3)} → {meanSquaredError(next).toFixed(3)}
          </div>
        </div>
      </section>

      <h2>Update the weight</h2>
      <p>
        At a weight of 3, the mean slope is −20.8. Multiply it by the{" "}
        <strong>learning rate</strong> of 0.02 and subtract the result.
      </p>
      <pre>3 − 0.02 × (−20.8) = 3.416</pre>
      <details>
        <summary>What if the learning rate is 0.2?</summary>
        <p>
          The weight jumps to 7.16, far past the minimum near 3.95. A step in
          the right direction can still overshoot.
        </p>
      </details>
      <p>
        With many weights, the <strong>gradient</strong> holds one slope per
        weight. See them move together in{" "}
        <a href="https://www.3blue1brown.com/lessons/gradient-descent/">
          3Blue1Brown’s gradient descent lesson
        </a>
        .
      </p>
    </>
  );
}
