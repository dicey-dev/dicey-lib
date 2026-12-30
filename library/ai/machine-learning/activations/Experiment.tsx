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
import { delay } from "./model";

const x = (km: number) => 38 + 48 * km;
const y = (minutes: number) => 145 - 10 * minutes;

export function Experiment() {
  const [mode, setMode] = useState("Linear");
  const [km, setKm] = useState(1);
  const [threshold, setThreshold] = useState(2);
  const active = mode === "ReLU";
  const { input, hidden, minutes } = delay(km, threshold, active);
  const points = [0, threshold, 5];
  return (
    <div className="grid gap-3">
      <Chart
        title="Predicted delay in minutes"
        legend={[
          ["dash", blue, "Target"],
          ["line", accent, "Network"],
          ["dot", green, "Trip"],
        ]}
      >
        <Plot
          height={235}
          label={`${mode} network at ${km} km predicts ${minutes} minutes. The target stays flat to 2 km, then rises 2 minutes per km.`}
        >
          {[-2, 0, 4, 8, 12].map((n) => (
            <g key={n}>
              <path stroke={border} d={`M32 ${y(n)}H290`} />
              <text x="23" y={y(n) + 5} textAnchor="end">
                {n}
              </text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <text key={n} x={x(n)} y="200" textAnchor="middle">
              {n}
            </text>
          ))}
          <text x="282" y="226" textAnchor="end">
            kilometres
          </text>
          <polyline
            points={points
              .map((t) => `${x(t)},${y(delay(t, threshold, active).minutes)}`)
              .join(" ")}
            fill="none"
            stroke={accent}
            strokeWidth="4"
          />
          <path
            d={`M${x(0)} ${y(4)}H${x(2)}L${x(5)} ${y(10)}`}
            stroke={blue}
            strokeWidth="2.5"
            strokeDasharray="6 5"
            fill="none"
          />
          <circle
            cx={x(km)}
            cy={y(minutes)}
            r="6"
            fill={green}
            stroke="var(--surface)"
            strokeWidth="2"
          />
        </Plot>
      </Chart>
      <Choices
        label="Activation"
        options={["Linear", "ReLU"]}
        value={mode}
        onChange={setMode}
      />
      <Slider
        label="Trip in km"
        min={0}
        max={5}
        step={0.5}
        value={km}
        onChange={setKm}
      />
      <Slider
        label="Threshold in km"
        min={1}
        max={3}
        step={0.5}
        value={threshold}
        onChange={setThreshold}
      />
      <div role="status" className="lab-output tabular-nums">
        Input to activation · {input}
        <br />
        Hidden output · {hidden}
        <br />
        <strong>Delay · {minutes} min</strong> (target{" "}
        {delay(km, 2, true).minutes})
      </div>
    </div>
  );
}
