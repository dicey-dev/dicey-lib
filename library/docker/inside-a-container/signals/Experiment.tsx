"use client";

import { useState } from "react";
import { Choice } from "../../Choice";
import { processes, stop, type Startup } from "./model";

export function Experiment() {
  const [startup, setStartup] = useState<Startup>("script");
  const [handler, setHandler] = useState<"yes" | "no">("yes");
  const [stopped, setStopped] = useState(false);
  const result = stop(startup, handler === "yes");
  return (
    <div className="grid gap-5">
      <Choice
        label="How the server starts"
        options={[
          ["script", "Script runs it"],
          ["exec", "Script uses exec"],
          ["init", "init: true"],
        ]}
        value={startup}
        onChange={(next) => {
          setStartup(next);
          setStopped(false);
        }}
      />
      <Choice
        label="Server handles the stop signal, SIGTERM"
        options={[
          ["yes", "Yes"],
          ["no", "No"],
        ]}
        value={handler}
        onChange={(next) => {
          setHandler(next);
          setStopped(false);
        }}
      />
      <div className="lab-chart">
        <p className="m-0 mb-2 font-semibold">
          {stopped ? "Processes before the stop" : "Processes in the container"}
        </p>
        <ol className="m-0 grid list-none gap-1 p-0 font-mono text-sm">
          {processes[startup].map((name, i) => (
            <li key={name} style={{ paddingLeft: `${i * 1.25}rem` }}>
              {i > 0 && <span aria-hidden="true">└ </span>}
              <strong>PID {i + 1}</strong> {name}
            </li>
          ))}
        </ol>
      </div>
      <div className="lab-controls">
        <button
          type="button"
          className="primary"
          onClick={() => setStopped(true)}
        >
          Stop container
        </button>
      </div>
      <div className="lab-output" role="status">
        {stopped ? (
          <>
            <ol className="m-0 grid list-none gap-2 p-0">
              {result.events.map(([time, text]) => (
                <li
                  key={text}
                  className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-2"
                >
                  <span className="font-mono text-sm leading-6">{time}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 font-semibold">
              {result.clean ? "Clean stop" : "Work cut off"} ·{" "}
              {result.seconds === 0 ? "under 1" : result.seconds} s · exit code{" "}
              {result.exit}
            </div>
          </>
        ) : (
          "Press stop and follow the signal."
        )}
      </div>
      <p className="lab-caption m-0">
        This server needs one second to finish its current request. With init,
        Docker runs the server directly under docker-init.
      </p>
    </div>
  );
}
