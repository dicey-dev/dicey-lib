"use client";
import { useState } from "react";
import { Chart, Choices, Plot, accent, blue, border, green } from "../../Lab";
import { fits, mse, training, validation, testRides } from "./model";

const x = (i: number) => 42 + i * 60;
const y = (minutes: number) => 174 - 6.5 * minutes;
const options = Object.keys(fits) as (keyof typeof fits)[];

export function Experiment() {
  const [model, setModel] = useState<keyof typeof fits>("Constant");
  const [locked, setLocked] = useState(false);
  const predictions = fits[model];
  const rides = locked ? testRides : validation;
  const split = locked ? "Test" : "Validation";
  return (
    <div className="grid gap-3">
      <Chart
        title={`Minutes · ${model}`}
        legend={[
          ["dot", blue, "Training"],
          ["diamond", green, split],
          ["line", accent, "Prediction"],
        ]}
      >
        <Plot
          label={`${model} predicts ${predictions.join(", ")} minutes for one through five kilometres. Training rides took ${training.join(", ")}. ${split} rides took ${rides.join(", ")}.`}
        >
          {[0, 5, 10, 15, 20].map((n) => (
            <g key={n}>
              <path d={`M34 ${y(n)}H294`} stroke={border} />
              <text x="25" y={y(n) + 4} textAnchor="end">
                {n}
              </text>
            </g>
          ))}
          <polyline
            points={predictions.map((t, i) => `${x(i)},${y(t)}`).join(" ")}
            fill="none"
            stroke={accent}
            strokeWidth="3"
          />
          {training.map((t, i) => (
            <g key={i}>
              <text x={x(i)} y="194" textAnchor="middle">
                {i + 1}
              </text>
              <circle cx={x(i)} cy={y(t)} r="5" fill={blue} />
              <path
                d={`M${x(i)} ${y(rides[i]) - 6}l6 6-6 6-6-6Z`}
                fill="var(--surface)"
                stroke={green}
                strokeWidth="2.5"
              />
            </g>
          ))}
          <text x="286" y="216" textAnchor="end">
            kilometres
          </text>
        </Plot>
      </Chart>
      {!locked && (
        <Choices
          label="Model"
          value={model}
          options={options}
          onChange={setModel}
        />
      )}
      <div className="lab-output tabular-nums" role="status">
        <strong>Mean squared error</strong>
        <br />
        Training · {mse(predictions, training)}
        <br />
        Validation · {mse(predictions, validation)}
        <br />
        {locked && (
          <>
            Test · {mse(predictions, testRides)}
            <br />
            Keep this result as your final check.
          </>
        )}
      </div>
      <div className="lab-controls">
        <button
          type="button"
          onClick={() => {
            if (locked) setModel("Constant");
            setLocked(!locked);
          }}
        >
          {locked ? "Restart example" : "Lock choice and test"}
        </button>
      </div>
    </div>
  );
}
