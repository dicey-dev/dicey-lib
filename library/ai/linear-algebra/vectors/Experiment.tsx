"use client";
import { useState } from "react";
import { Chart, Slider, accent, blue, green } from "../../Lab";
import { Arrow, Plane } from "../Plane";
import { combine, type Vector } from "../model";

const fish: Vector = [2, 1];
const loan: Vector = [1, 2];

export function Experiment() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const start: Vector = [2 * a, a];
  const sum = combine(a, fish, b, loan);
  return (
    <div className="grid gap-3">
      <Chart
        title="River across · Money up"
        legend={[
          ["arrow", blue, "Fish"],
          ["arrow", green, "Loan"],
          ["arrow", accent, "Sum"],
        ]}
      >
        <Plane
          label={`Fish moves to (${start.join(", ")}). Adding loan reaches (${sum.join(", ")}).`}
        >
          <path
            d={`M0 0 L${b} ${2 * b} L${sum.join(" ")}`}
            stroke="var(--muted)"
            strokeWidth=".05"
            strokeDasharray=".14 .12"
            fill="none"
          />
          <Arrow to={start} color={blue} />
          <Arrow from={start} to={sum} color={green} />
          <Arrow to={sum} color={accent} />
        </Plane>
      </Chart>
      <Slider
        label="Fish scale"
        min={-1}
        max={1}
        step={0.25}
        value={a}
        onChange={setA}
      />
      <Slider
        label="Loan scale"
        min={-1}
        max={1}
        step={0.25}
        value={b}
        onChange={setB}
      />
      <div className="lab-controls">
        <button
          type="button"
          onClick={() => {
            setA(0.5);
            setB(0.5);
          }}
        >
          Equal blend
        </button>
        <button
          type="button"
          onClick={() => {
            setA(1);
            setB(1);
          }}
        >
          Reset
        </button>
      </div>
      <div className="lab-output tabular-nums" role="status">
        ({start.join(", ")}) + ({b}, {2 * b})<br />
        <strong>Sum · ({sum.join(", ")})</strong>
      </div>
    </div>
  );
}
