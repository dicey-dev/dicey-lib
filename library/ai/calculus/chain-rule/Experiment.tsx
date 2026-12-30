"use client";
import { useState } from "react";
import { Chart, Slider, accent, green } from "../../Lab";
import { trip } from "../model";

export function Experiment() {
  const [w, setW] = useState(3);
  const [km, setKm] = useState(2);
  const { minutes, loss, perMinute, perWeight } = trip(w, km);
  const after = trip(w + 0.1, km);
  const stages = [
    ["Weight", w, w + 0.1],
    ["Minutes", minutes, after.minutes],
    ["Squared miss", loss, after.loss],
  ] as const;
  return (
    <div className="grid gap-3">
      <Chart
        title="What if the weight rises by 0.1?"
        legend={[
          ["line", accent, "Now"],
          ["line", green, "After +0.1"],
        ]}
      >
        <div className="grid gap-2 tabular-nums">
          {stages.map(([name, before, next], i) => (
            <div key={name}>
              {i > 0 && (
                <div className="lab-caption mb-1">
                  {i === 1
                    ? `↓ Multiply by ${km} km`
                    : "↓ Subtract 8 and square"}
                </div>
              )}
              <div className="mb-1 flex flex-wrap justify-between gap-x-2">
                <strong>{name}</strong>
                <span>
                  {before} → {Number(next.toFixed(2))}
                </span>
              </div>
              <div aria-hidden="true" className="grid gap-1">
                {[before, next].map((n, j) => (
                  <div
                    key={j}
                    className="h-2 rounded-sm"
                    style={{
                      width: (n / Math.max(before, next)) * 100 + "%",
                      background: j === 0 ? accent : green,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Chart>
      <Slider
        label="Weight in min/km"
        min={1}
        max={5}
        step={0.5}
        value={w}
        onChange={setW}
      />
      <Slider
        label="Distance in km"
        min={1}
        max={3}
        value={km}
        onChange={setKm}
      />
      <div role="status" className="lab-output tabular-nums">
        <strong>
          Loss slope · {perMinute} × {km} = {perWeight}
        </strong>
        <br />
        Estimated loss change · {Number((0.1 * perWeight).toFixed(2))}
        <br />
        Actual change · {Number((after.loss - loss).toFixed(2))}
      </div>
    </div>
  );
}
