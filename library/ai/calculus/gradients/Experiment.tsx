"use client";
import { useState } from "react";
import { Chart, Plot, Slider, accent, blue, green } from "../../Lab";
import { bowl } from "../model";

const x = (a: number) => 150 + (a - 4) * 38;
const y = (b: number) => 106 - (b - 2) * 38;

export function Experiment() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const { loss, da, db, nextA, nextB } = bowl(a, b);
  return (
    <div className="grid gap-3">
      <Chart
        title={`Loss from above · ${loss}`}
        legend={[
          ["line", blue, "Equal loss"],
          ["dot", accent, "Now"],
          ["diamond", green, "Next"],
        ]}
      >
        <Plot
          label={`Loss contours around (4, 2). Downhill step from (${a}, ${b}) to (${nextA}, ${nextB}).`}
          height={242}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <text key={n} x={x(n)} y="218" textAnchor="middle">
              {n}
            </text>
          ))}
          {[0, 1, 2, 3, 4].map((n) => (
            <text key={n} x={10} y={y(n) + 5}>
              {n}
            </text>
          ))}
          <text x="265" y="238">
            a
          </text>
          <text x="10" y="16">
            b
          </text>
          {[1, 4, 9].map((level) => (
            <ellipse
              key={level}
              cx={x(4)}
              cy={y(2)}
              rx={38 * Math.sqrt(level)}
              ry={38 * Math.sqrt(level / 2)}
              fill={blue}
              fillOpacity=".05"
              stroke={blue}
              strokeWidth="1.6"
            />
          ))}
          <path
            d="M145 106h10M150 101v10"
            stroke="var(--ink)"
            strokeWidth="2"
          />
          <path
            d={`M${x(a)} ${y(b)} L${x(nextA)} ${y(nextB)}`}
            stroke={green}
            strokeWidth="3"
            strokeDasharray="4 3"
          />
          <circle cx={x(a)} cy={y(b)} r="6" fill={accent} />
          <path
            d={`M${x(nextA)} ${y(nextB) - 8}l8 8-8 8-8-8Z`}
            fill="none"
            stroke={green}
            strokeWidth="2.5"
          />
        </Plot>
      </Chart>
      <Slider
        label="Weight a"
        min={1}
        max={7}
        step={0.25}
        value={a}
        onChange={setA}
      />
      <Slider
        label="Weight b"
        min={0}
        max={4}
        step={0.25}
        value={b}
        onChange={setB}
      />
      <div role="status" className="lab-output tabular-nums">
        <strong>
          Gradient · ({da}, {db})
        </strong>
        <br />
        Next · ({nextA}, {nextB})<br />
        Loss · {loss} → {bowl(nextA, nextB).loss}
      </div>
      <div className="lab-controls">
        <button
          type="button"
          onClick={() => {
            setA(2);
            setB(3);
          }}
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => {
            setA(4);
            setB(2);
          }}
        >
          Find minimum
        </button>
      </div>
    </div>
  );
}
