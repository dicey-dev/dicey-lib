"use client";
import { useState } from "react";
import { Chart, Choices, accent, blue, green } from "../../Lab";
import { Arrow, Plane } from "../Plane";
import { transform, type Matrix, type Vector } from "../model";

const maps: Record<string, Matrix> = {
  Shear: [
    [1, 1],
    [0, 1],
  ],
  Swap: [
    [0, 1],
    [1, 0],
  ],
  Flatten: [
    [1, 1],
    [0, 0],
  ],
};
const inputs: Record<string, Vector> = { Fish: [2, 1], Loan: [1, 2] };
const grid = [-1, 0, 1].flatMap((i): Matrix[] => [
  [
    [i, -1],
    [i, 1],
  ],
  [
    [-1, i],
    [1, i],
  ],
]);

export function Experiment() {
  const [name, setName] = useState("Swap");
  const [token, setToken] = useState("Fish");
  const input = inputs[token];
  const rows = maps[name];
  const output = transform(rows, input);
  return (
    <div className="grid gap-3">
      <Chart
        title={`(${input.join(", ")}) → (${output.join(", ")})`}
        legend={[
          ["arrow", blue, "Input"],
          ["arrow", accent, "Output"],
          ["line", green, "Mapped grid"],
        ]}
      >
        <Plane label={`${name} sends ${token} to (${output.join(", ")}).`}>
          {grid.map(([u, v], i) => (
            <path
              key={i}
              d={`M${transform(rows, u).join(" ")} L${transform(rows, v).join(" ")}`}
              stroke={green}
              strokeWidth=".055"
            />
          ))}
          <Arrow to={input} color={blue} />
          <Arrow to={output} color={accent} />
        </Plane>
      </Chart>
      <Choices
        label="Transformation"
        options={Object.keys(maps)}
        value={name}
        onChange={setName}
      />
      <Choices
        label="Input token"
        options={Object.keys(inputs)}
        value={token}
        onChange={setToken}
      />
      <div className="lab-output tabular-nums" role="status">
        {rows.map((row, i) => (
          <div key={i}>
            [{row.join("  ")}] · ({input.join(", ")}) ={" "}
            <strong>{output[i]}</strong>
          </div>
        ))}
        {name === "Flatten"
          ? "Both tokens land on the same point."
          : "Each row gives one coordinate."}
      </div>
    </div>
  );
}
