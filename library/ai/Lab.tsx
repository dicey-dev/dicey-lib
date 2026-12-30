import { useId, type ReactNode } from "react";

export const accent = "var(--accent)";
export const green = "var(--lab-green)";
export const blue = "var(--lab-blue)";
export const border = "var(--border)";

type Mark = "line" | "dash" | "dot" | "diamond" | "arrow";

export function Chart({
  title,
  legend,
  children,
}: {
  title: string;
  legend: [Mark, string, string][];
  children: ReactNode;
}) {
  return (
    <figure className="lab-chart min-w-0">
      <figcaption className="mb-2 font-semibold tabular-nums">
        {title}
      </figcaption>
      {children}
      <ul className="lab-legend" aria-label="Chart key">
        {legend.map(([mark, color, name]) => (
          <li key={name}>
            <svg aria-hidden="true" width="18" height="14" fill={color}>
              {mark === "dot" ? (
                <circle cx="9" cy="7" r="5" />
              ) : mark === "diamond" ? (
                <path
                  d="M9 1l6 6-6 6-6-6Z"
                  stroke={color}
                  strokeWidth="2"
                  fill="none"
                />
              ) : mark === "arrow" ? (
                <path d="M0 6h10V2l8 5-8 5V8H0Z" />
              ) : (
                <path
                  d="M0 7H18"
                  stroke={color}
                  strokeWidth="3"
                  strokeDasharray={mark === "dash" ? "4 3" : undefined}
                />
              )}
            </svg>
            {name}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function Plot({
  label,
  children,
  height = 220,
}: {
  label: string;
  children: ReactNode;
  height?: number;
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 300 ${height}`}
      className="mx-auto block h-auto w-full max-w-sm"
      fill="var(--ink)"
      fontSize="15"
    >
      {children}
    </svg>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex justify-between gap-2 font-semibold">
        {label}
        <span aria-hidden="true" className="tabular-nums">
          {value}
        </span>
      </label>
      <input
        type="range"
        className="block w-full"
        id={id}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="lab-controls" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
