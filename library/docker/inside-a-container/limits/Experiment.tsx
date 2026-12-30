"use client";

import { useId, useState } from "react";
import { Choice } from "../../Choice";
import { memory, MEMORY_LIMIT, PERIOD, schedule } from "./model";

const SPAN = 400; // ms shown on the timeline
const waiting =
  "repeating-linear-gradient(45deg, var(--border) 0 4px, transparent 4px 9px)";
const percent = (part: number, whole: number) => `${(100 * part) / whole}%`;

function Cpu() {
  const [limit, setLimit] = useState(1);
  const [threads, setThreads] = useState(1);
  const { quota, slices, finish } = schedule(limit, threads);
  const paused = slices.reduce((total, s) => total + s.wait, 0);
  return (
    <>
      <Choice
        label="CPU limit"
        options={[
          [0.5, "0.5"],
          [1, "1"],
          [2, "2"],
        ]}
        value={limit}
        onChange={setLimit}
      />
      <Choice
        label="Threads sharing the work"
        options={[
          [1, "1"],
          [2, "2"],
          [4, "4"],
        ]}
        value={threads}
        onChange={setThreads}
      />
      <div className="lab-chart">
        <p className="m-0 mb-3 font-semibold">
          One request, 200 ms of CPU work
        </p>
        <div
          role="img"
          aria-label={`${slices.map((s) => `Period ${s.start / PERIOD + 1} runs for ${s.run} ms and waits ${s.wait} ms`).join(". ")}.`}
          className="relative h-9 overflow-hidden rounded bg-(--surface)"
        >
          {slices.map((s) => (
            <span key={s.start}>
              <span
                className="absolute inset-y-0 bg-(--lab-green)"
                style={{
                  left: percent(s.start, SPAN),
                  width: percent(s.run, SPAN),
                }}
              />
              <span
                className="absolute inset-y-0"
                style={{
                  left: percent(s.start + s.run, SPAN),
                  width: percent(s.wait, SPAN),
                  background: waiting,
                }}
              />
            </span>
          ))}
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="absolute inset-y-0 w-px bg-(--ink) opacity-40"
              style={{ left: percent(i * PERIOD, SPAN) }}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="relative mt-1 h-5 text-sm tabular-nums"
        >
          {[0, 100, 200, 300, 400].map((ms) => (
            <span
              key={ms}
              className="absolute whitespace-nowrap"
              style={{
                left: percent(ms, SPAN),
                transform: `translateX(${ms === 0 ? 0 : ms === SPAN ? -100 : -50}%)`,
              }}
            >
              {ms}
            </span>
          ))}
        </div>
        <ul className="lab-legend">
          <li>
            <span className="h-3 w-5 rounded-sm bg-(--lab-green)" />
            Running
          </li>
          <li>
            <span
              className="h-3 w-5 rounded-sm border border-(--border)"
              style={{ background: waiting }}
            />
            Waiting
          </li>
          <li>Time in ms</li>
        </ul>
      </div>
      <div className="lab-output" role="status">
        <strong>Done after {finish} ms.</strong>{" "}
        {paused > 0
          ? `The budget is ${quota} ms of CPU time per 100 ms. The request spent ${paused} ms waiting for a refill.`
          : `The budget is ${quota} ms of CPU time per 100 ms. The request never had to wait for a refill.`}
      </div>
      <p className="lab-caption m-0">
        The request starts with a fresh budget and the host has four idle CPUs.
        Real schedulers add small delays.
      </p>
    </>
  );
}

function Memory() {
  const id = useId();
  const [app, setApp] = useState(96);
  const { killed, cache, reclaiming } = memory(app);
  const scale = 320;
  return (
    <>
      <div>
        <label
          htmlFor={id}
          className="flex flex-wrap justify-between gap-x-4 font-semibold"
        >
          <span>Memory the app holds</span>
          <span className="tabular-nums">{app} MB</span>
        </label>
        <input
          id={id}
          type="range"
          min={64}
          max={scale}
          step={16}
          value={app}
          aria-valuetext={`${app} MB`}
          onChange={(e) => setApp(Number(e.target.value))}
          className="w-full"
        />
      </div>
      <div className="lab-chart">
        <p className="m-0 mb-3 font-semibold">Limit · {MEMORY_LIMIT} MB</p>
        <div
          aria-hidden="true"
          className="relative flex h-9 overflow-hidden rounded bg-(--surface)"
        >
          <span
            className={killed ? "" : "bg-(--lab-green)"}
            style={{
              width: percent(app, scale),
              background: killed ? waiting : undefined,
            }}
          />
          <span
            className="bg-(--lab-blue)"
            style={{ width: percent(cache, scale) }}
          />
          <span
            className="absolute inset-y-0 w-0.5 bg-(--ink)"
            style={{ left: percent(MEMORY_LIMIT, scale) }}
          />
        </div>
        <ul className="lab-legend">
          <li>
            <span
              className={`h-3 w-5 rounded-sm border border-(--border) ${killed ? "" : "bg-(--lab-green)"}`}
              style={{ background: killed ? waiting : undefined }}
            />
            {killed ? "What the app asked for" : "App data"}
          </li>
          <li>
            <span className="h-3 w-5 rounded-sm bg-(--lab-blue)" />
            File cache · {cache} MB
          </li>
          <li>
            <span className="h-4 w-0.5 bg-(--ink)" />
            Limit
          </li>
        </ul>
      </div>
      <div className="lab-output" role="status">
        <strong>
          {killed
            ? "Killed · exit code 137."
            : reclaiming
              ? "Running with less cache."
              : "Running."}
        </strong>{" "}
        {killed
          ? "The kernel had nothing left to reclaim, so its out-of-memory killer ended the app."
          : reclaiming
            ? "The kernel dropped cached file data to make room. It can read those files again."
            : "App data and cached files both fit."}
      </div>
      <p className="lab-caption m-0">
        This container has no swap and one process.
      </p>
    </>
  );
}

export function Experiment() {
  const [resource, setResource] = useState<"cpu" | "memory">("cpu");
  return (
    <div className="grid gap-5">
      <Choice
        label="Limit to test"
        options={[
          ["cpu", "CPU"],
          ["memory", "Memory"],
        ]}
        value={resource}
        onChange={setResource}
      />
      {resource === "cpu" ? <Cpu /> : <Memory />}
    </div>
  );
}
