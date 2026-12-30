"use client";
import { useState } from "react";
import { Chart, accent, green } from "../../Lab";
import { backward, forward, start, update } from "./model";

const show = (n: number) => Number(n.toFixed(4));

export function Experiment() {
  const [weights, setWeights] = useState(start);
  const [reverse, setReverse] = useState(false);
  const [steps, setSteps] = useState(0);
  const { h, k, minutes, loss } = forward(weights);
  const { da, db, dMinutes, dh } = backward(weights);
  const rows = [
    {
      name: "First ReLU",
      value: h,
      slope: dh,
      operation: `2 × a (${show(weights.a)})`,
      factor: h > 0 ? 2 : 0,
    },
    {
      name: "Second ReLU",
      value: k,
      slope: dMinutes,
      operation: `× b (${show(weights.b)})`,
      factor: k > 0 ? weights.b : 0,
    },
    {
      name: "Minutes",
      value: minutes,
      slope: dMinutes,
      operation: "Add 2",
      factor: 1,
    },
    {
      name: "Loss",
      value: loss,
      slope: 1,
      operation: "Square miss",
      factor: dMinutes,
    },
  ];

  function reset(a: number) {
    setWeights({ ...start, a });
    setReverse(false);
    setSteps(0);
  }

  return (
    <div className="grid gap-3">
      <Chart
        title={`2 km ride · Target 8 min · Step ${steps}`}
        legend={[
          ["arrow", accent, "Values down"],
          ["arrow", green, "Slopes up"],
        ]}
      >
        <div className="tabular-nums">
          {rows.map(({ name, value, slope, operation, factor }) => (
            <div key={name}>
              <div className="flex flex-wrap justify-between gap-1 py-1 text-sm">
                <span style={{ color: accent }}>↓ {operation}</span>
                {reverse && (
                  <span style={{ color: green }}>↑ × {show(factor)}</span>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-1 rounded-lg bg-[var(--surface)] px-2 py-2">
                <strong>{name}</strong>
                <span style={{ color: accent }}>{show(value)}</span>
                {reverse && (
                  <span style={{ color: green }}>
                    <span className="sr-only">Loss slope for {name}</span> ↑{" "}
                    {show(slope)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Chart>
      <div className="lab-controls">
        <button
          type="button"
          className="primary"
          onClick={() => {
            if (reverse) {
              setWeights(update(weights));
              setSteps(steps + 1);
            }
            setReverse(!reverse);
          }}
        >
          {reverse ? "Update both weights" : "Trace backward"}
        </button>
        <button type="button" onClick={() => reset(-1)}>
          Try a negative weight
        </button>
        <button type="button" onClick={() => reset(1)}>
          Reset
        </button>
      </div>
      <div role="status" className="lab-output tabular-nums">
        {reverse ? (
          <>
            <strong>
              Weight slopes · ({show(da)}, {show(db)})
            </strong>
            <br />
            {h === 0
              ? "The first ReLU is off. Neither weight gets a signal on this ride."
              : "Subtract 0.025 times each slope."}
          </>
        ) : (
          <>
            Prediction · {show(minutes)} min
            <br />
            <strong>Loss · {show(loss)}</strong>
          </>
        )}
      </div>
    </div>
  );
}
