"use client";

import { useId, useRef, useState } from "react";
import { choices, END, sample, START, write } from "./model";

const show = (token: string) => token.replace(" ", "·");
const percent = (p: number) => `${Math.round(p * 100)}%`;
const random = () => Math.random();
const intro = "Pick a token or sample one at random.";

function Tokens({ tokens }: { tokens: string[] }) {
  return (
    <>
      <span className="sr-only">{tokens.join("")}</span>
      <span
        aria-hidden="true"
        className="flex flex-wrap gap-1 font-mono text-sm"
      >
        {tokens.map((token, i) => (
          <span
            key={i}
            className="rounded border bg-(--surface) px-1.5 py-1 text-(--ink)"
            style={{
              borderColor: "var(--border)",
              borderBottom: `3px solid var(${i % 2 ? "--lab-blue" : "--lab-green"})`,
            }}
          >
            {show(token)}
          </span>
        ))}
      </span>
    </>
  );
}

export function Experiment() {
  const id = useId();
  const resetButton = useRef<HTMLButtonElement>(null);
  const [tokens, setTokens] = useState([START]);
  const [temperature, setTemperature] = useState(1);
  const [message, setMessage] = useState(intro);
  const [samples, setSamples] = useState<{
    temperature: number;
    texts: string[][];
  }>();
  const latest = tokens[tokens.length - 1];
  const options = choices(latest, temperature);
  const done = latest === END;

  function add(token: string, how: string) {
    setTokens([...tokens, token]);
    if (token === END) {
      setMessage(`${how} The full stop ends the sentence.`);
      // The choices disappear here, so keep keyboard focus nearby.
      resetButton.current?.focus();
      return;
    }
    const joins = token.startsWith(" ")
      ? "It starts with a space."
      : "It joins the previous piece.";
    setMessage(`${how} ${joins} Watch the new odds.`);
  }

  function draw() {
    if (done) return;
    const roll = random();
    const token = sample(options, roll);
    const chance = options.find((o) => o.token === token)!.probability;
    add(token, `Drew “${show(token)}” (${percent(chance)}).`);
  }

  function reset() {
    setTokens([START]);
    setTemperature(1);
    setSamples(undefined);
    setMessage(intro);
  }

  return (
    <div className="grid gap-4">
      <div className="lab-chart min-w-0">
        <p className="m-0 mb-2 font-semibold">Text so far</p>
        <Tokens tokens={tokens} />
        <p className="lab-caption m-0 mt-2">
          Each box holds one token. A raised dot marks a space.
        </p>

        <p className="m-0 mt-5 mb-2 font-semibold">
          {done
            ? "This text is finished"
            : `Odds for what follows “${show(latest)}”`}
        </p>
        <ul className="m-0 grid list-none gap-2 p-0">
          {options.map((option, i) => (
            <li
              key={i}
              className="m-0 grid grid-cols-[6rem_minmax(0,1fr)_2.75rem] items-center gap-2 p-0"
            >
              <button
                type="button"
                className="font-mono"
                style={{ width: "100%", paddingInline: 6 }}
                aria-label={`Choose ${option.token.trim()}, ${percent(option.probability)}`}
                onClick={() =>
                  add(
                    option.token,
                    `You chose “${show(option.token)}” (${percent(option.probability)}).`,
                  )
                }
              >
                {show(option.token)}
              </button>
              <span
                aria-hidden="true"
                className="h-4 overflow-hidden rounded bg-(--border)"
              >
                <span
                  className="block h-full rounded bg-(--lab-blue) motion-safe:transition-[width] motion-safe:duration-300"
                  style={{ width: `${option.probability * 100}%` }}
                />
              </span>
              <span
                aria-hidden="true"
                className="text-right text-sm tabular-nums"
              >
                {percent(option.probability)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0">{message}</p>
      </div>
      <div className="lab-controls">
        <button
          type="button"
          aria-disabled={done}
          style={done ? { opacity: 0.5 } : undefined}
          onClick={draw}
        >
          Sample next token
        </button>
        <button ref={resetButton} type="button" onClick={reset}>
          Start over
        </button>
      </div>

      <div>
        <label
          htmlFor={id}
          className="flex flex-wrap justify-between gap-x-4 font-semibold"
        >
          <span>Temperature</span>
          <span className="tabular-nums">{temperature.toFixed(1)}</span>
        </label>
        <input
          id={id}
          type="range"
          min={0.2}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="w-full"
        />
        <p className="lab-caption m-0 flex justify-between gap-4">
          <span>Favour the likely token</span>
          <span className="text-right">Give others a chance</span>
        </p>
      </div>

      <div>
        <button
          type="button"
          onClick={() =>
            setSamples({
              temperature,
              texts: [0, 1, 2].map(() => write(temperature, random)),
            })
          }
        >
          Write three samples
        </button>
        <div role="status">
          {samples && (
            <div className="lab-chart mt-3">
              <p className="m-0 mb-3 font-semibold">
                Three draws at temperature {samples.temperature.toFixed(1)}
              </p>
              <ol className="m-0 grid list-none gap-3 p-0">
                {samples.texts.map((text, i) => (
                  <li key={i} className="m-0 p-0">
                    <Tokens tokens={text} />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>

      <p className="lab-caption m-0">
        This example uses made-up odds based on the last token alone. A
        transformer can use a longer context. Token boundaries vary by model.
      </p>
    </div>
  );
}
