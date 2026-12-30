import type { ReactNode } from "react";
import { Plot, border } from "../Lab";
import type { Vector } from "./model";

export function Plane({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Plot label={label} height={248}>
      {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
        <g key={n}>
          <path
            d={`M${150 + 34 * n} 14V232 M40 ${122 - 34 * n}H260`}
            stroke={n === 0 ? "var(--muted)" : border}
          />
          <text x={150 + 34 * n} y={246} textAnchor="middle">
            {n}
          </text>
          <text x={33} y={127 - 34 * n} textAnchor="end">
            {n}
          </text>
        </g>
      ))}
      <g transform="translate(150 122) scale(34 -34)">{children}</g>
    </Plot>
  );
}

export function Arrow({
  from = [0, 0],
  to,
  color,
}: {
  from?: Vector;
  to: Vector;
  color: string;
}) {
  const [x, y] = from;
  const angle = (Math.atan2(to[1] - y, to[0] - x) * 180) / Math.PI;
  if (to[0] === x && to[1] === y)
    return <circle cx={x} cy={y} r=".12" fill={color} />;
  return (
    <g stroke={color} fill={color}>
      <line x1={x} y1={y} x2={to[0]} y2={to[1]} strokeWidth=".09" />
      <path
        d="M0 0L-.3 .14V-.14Z"
        strokeWidth=".035"
        transform={`translate(${to.join(" ")}) rotate(${angle})`}
      />
    </g>
  );
}
