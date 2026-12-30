import type { ReactNode } from "react";
import { Box, ChevronDown } from "lucide-react";

export function Lab({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="panel my-7 space-y-4 text-base leading-relaxed"
    >
      <div className="flex items-center gap-2 font-semibold">
        <span className="accent text-xs uppercase tracking-widest">
          Simulation
        </span>
        <span className="h-px grow bg-[var(--border)]" />
        {title}
      </div>
      {children}
    </section>
  );
}

export function Choices({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className="min-h-11 rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium hover:border-[var(--accent)] aria-pressed:border-[var(--accent)] aria-pressed:bg-[var(--accent)] aria-pressed:text-[var(--surface)]"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Pod({
  children,
  ready = true,
}: {
  children: ReactNode;
  ready?: boolean;
}) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-medium text-sm " +
        (ready ? "accent bg-[var(--surface)]" : "muted border-dashed")
      }
    >
      <Box size={16} aria-hidden="true" />
      {children}
    </span>
  );
}

export function Route({ steps }: { steps: string[] }) {
  return (
    <ol className="grid justify-items-center text-center text-sm font-medium">
      {steps.map((step, i) => (
        <li className="grid justify-items-center" key={step}>
          {i > 0 && (
            <ChevronDown className="accent" size={20} aria-hidden="true" />
          )}
          <span className="rounded-lg bg-[var(--faint)] px-4 py-2">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre
      tabIndex={0}
      className="my-4 rounded-lg bg-[var(--faint)] p-4 text-sm leading-relaxed"
    >
      <code>{children}</code>
    </pre>
  );
}
