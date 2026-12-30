"use client";
import { useState } from "react";
import {
  Chart,
  Choices,
  Plot,
  Slider,
  accent,
  blue,
  border,
  green,
} from "../../Lab";
import { derivative, loss } from "../model";

const x = (w: number) => 20 + 36 * w;
const y = (l: number) => 148 - 13 * l;

export function Experiment() {
  const [w, setW] = useState(2);
  const [step, setStep] = useState("1");
  const h = Number(step);
  const left = w === 1 ? 0.2 : 0.75;
  const slope = derivative(w);
  const average = (loss(w + h) - loss(w)) / h;
  return (
    <div className="grid gap-3">
      <Chart
        title={`Loss · ${loss(w)}`}
        legend={[
          ["line", blue, "Loss"],
          ["dash", green, "Step slope"],
          ["line", accent, "Local slope"],
        ]}
      >
        <Plot
          label={`Bowl with minimum at 4. At weight ${w}, local slope ${slope} and average slope ${average.toFixed(2)}.`}
        >
          {[0, 4, 9].map((l) => (
            <g key={l}>
              <path stroke={border} d={`M46 ${y(l)}H280`} />
              <text x="20" y={y(l) + 5}>
                {l}
              </text>
            </g>
          ))}
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <text key={n} x={x(n)} y="192" textAnchor="middle">
              {n}
            </text>
          ))}
          <text x="20" y="14">
            loss
          </text>
          <text x="278" y="216" textAnchor="end">
            weight
          </text>
          <path
            d={`M${x(1)} ${y(9)} Q${x(4)} ${y(-9)} ${x(7)} ${y(9)}`}
            fill="none"
            stroke={blue}
            strokeWidth="3"
          />
          <line
            x1={x(w - left)}
            y1={y(loss(w) - left * slope)}
            x2={x(w + 1)}
            y2={y(loss(w) + slope)}
            stroke={accent}
            strokeWidth="3"
          />
          <line
            x1={x(w - left)}
            y1={y(loss(w) - left * average)}
            x2={x(w + 1)}
            y2={y(loss(w) + average)}
            stroke={green}
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <circle cx={x(w)} cy={y(loss(w))} fill={accent} r="6" />
          <circle
            cx={x(w + h)}
            cy={y(loss(w + h))}
            fill="var(--surface)"
            stroke={green}
            strokeWidth="2"
            r="4"
          />
        </Plot>
      </Chart>
      <Slider label="Weight" min={1} max={6} value={w} onChange={setW} />
      <div>
        <div className="mb-1 font-semibold">Step to the right</div>
        <Choices
          label="Step size"
          options={["1", "0.5", "0.1", "0.01"]}
          value={step}
          onChange={setStep}
        />
      </div>
      <div role="status" className="lab-output tabular-nums">
        Step slope · {average.toFixed(2)}
        <br />
        <strong>Local slope · {slope}</strong>
        <br />
        {slope === 0
          ? "At the bottom. Either move raises loss."
          : `A small move ${slope < 0 ? "right" : "left"} lowers loss.`}
      </div>
    </div>
  );
}
