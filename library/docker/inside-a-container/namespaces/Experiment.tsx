"use client";

import { useState } from "react";
import { all, HOST_PID, look, type Kind } from "./model";

const messages: Record<Kind, [string, string]> = {
  pid: [
    "The app is PID 1 in its own process view.",
    "The app now uses the host’s PID for itself. Its files stayed the same.",
  ],
  files: [
    "The app sees the image’s files again.",
    "The app now sees the host’s files. Check what ps lists.",
  ],
  network: [
    "The app has its own localhost again. Only its port is there.",
    "The app now shares the host’s localhost and every port on it.",
  ],
  hostname: [
    "The app has its own hostname.",
    "The app now reports the server’s hostname.",
  ],
};

export function Experiment() {
  const [views, setViews] = useState(all(true));
  const [message, setMessage] = useState(
    "Every view is private. Share one at a time.",
  );
  const seen = look(views);
  const rows: [Kind, string, string, string[]][] = [
    ["pid", "Process IDs", "own PID", [String(seen.ownPid)]],
    ["files", "Files", "ls /", [seen.files]],
    ["network", "Network", "ports on localhost", seen.ports],
    ["hostname", "Hostname", "hostname", [seen.hostname]],
  ];

  function reset(isPrivate: boolean) {
    setViews(all(isPrivate));
    setMessage(
      isPrivate
        ? "Every view is private, close to Docker’s default."
        : "Every view is shared. This is an ordinary process on the server.",
    );
  }

  return (
    <div className="grid gap-4">
      <div className="lab-chart flex flex-wrap justify-between gap-x-4">
        <strong>The host sees</strong>
        <span className="font-mono text-sm self-center">
          PID {HOST_PID} web
        </span>
      </div>
      <div>
        <p className="m-0 mb-1 font-semibold">The app sees</p>
        <ul className="m-0 list-none p-0">
          {rows.map(([kind, name, command, output]) => (
            <li
              key={kind}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-(--border) py-3"
            >
              <div className="min-w-0">
                <div className="font-semibold">{name}</div>
                <div className="lab-caption">{command}</div>
                <div className="flex flex-wrap gap-x-3 font-mono text-sm">
                  {output.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                aria-label={`${name} private`}
                aria-pressed={views[kind]}
                onClick={() => {
                  setViews({ ...views, [kind]: !views[kind] });
                  setMessage(messages[kind][views[kind] ? 1 : 0]);
                }}
              >
                {views[kind] ? "Private" : "Shared"}
              </button>
            </li>
          ))}
          <li className="border-t border-(--border) pt-3">
            <div className="font-semibold">Process list</div>
            <div className="lab-caption">ps, read from /proc</div>
            <div className="flex flex-wrap gap-x-3 font-mono text-sm">
              {seen.ps.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </li>
        </ul>
      </div>
      <div className="lab-output" role="status">
        {message}
      </div>
      <div className="lab-controls">
        <button type="button" onClick={() => reset(true)}>
          All private
        </button>
        <button type="button" onClick={() => reset(false)}>
          All shared
        </button>
      </div>
      <p className="lab-caption m-0">
        Each switch restarts the app with a new setup. The names, ports and PIDs
        are made up. Docker can share the process, network and hostname views.
        It always gives a container its own file view.
      </p>
    </div>
  );
}
