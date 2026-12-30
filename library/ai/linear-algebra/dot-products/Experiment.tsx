"use client";
import { useState } from "react";
import { Chart, Slider, accent, blue, green } from "../../Lab";
import { Arrow, Plane } from "../Plane";
import { alignment } from "../model";

export function Experiment() {
  const [angle, setAngle] = useState(45);
  const [length, setLength] = useState(2);
  const { query, key, score, cosine } = alignment(angle, length);
  const foot = score / 2;
  return (
    <div className="grid gap-3">
      <Chart
        title="Query (1, 1) and a rotating key"
        legend={[
          ["arrow", accent, "Query"],
          ["arrow", blue, "Key"],
          ["dot", green, "Projection"],
        ]}
      >
        <Plane
          label={`Angle ${angle} degrees. Key projects ${(score / Math.SQRT2).toFixed(2)} units along the query.`}
        >
          <path
            d="M-3 -3L3 3"
            stroke="var(--muted)"
            strokeWidth=".045"
            strokeDasharray=".15 .1"
          />
          <path
            d={`M${key.join(" ")} L${foot} ${foot}`}
            stroke={green}
            strokeWidth=".06"
            strokeDasharray=".12 .1"
          />
          <Arrow to={key} color={blue} />
          <Arrow to={query} color={accent} />
          <circle
            cx={foot}
            cy={foot}
            r=".12"
            fill={green}
            stroke="var(--surface)"
            strokeWidth=".04"
          />
        </Plane>
      </Chart>
      <Slider
        label="Angle in degrees"
        min={0}
        max={180}
        step={15}
        value={angle}
        onChange={setAngle}
      />
      <Slider
        label="Key length"
        min={1}
        max={3}
        step={0.5}
        value={length}
        onChange={setLength}
      />
      <div role="status" className="lab-output tabular-nums">
        Key · ({key.map((n) => Number(n.toFixed(2))).join(", ")})<br />
        <strong>Dot product · {score.toFixed(2)}</strong>
        <br />
        Cosine similarity · {cosine.toFixed(2)}
      </div>
    </div>
  );
}
