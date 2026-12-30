"use client";

import { useState } from "react";
import { Choice } from "../../Choice";
import {
  canWrite,
  recreate,
  seen,
  start,
  write,
  type Source,
  type State,
} from "./model";

const intro = "The app reads seed.db straight from the image.";

function Files({
  names,
  empty = "empty",
}: {
  names: string[];
  empty?: string;
}) {
  return (
    <span className="font-mono text-sm">
      {names.length ? names.join(" · ") : empty}
    </span>
  );
}

export function Experiment() {
  const [state, setState] = useState<State>(start);
  const [message, setMessage] = useState(intro);
  const files = seen(state);

  function choose(source: Source) {
    if (source === state.source) return;
    setState(recreate(state, source));
    setMessage(
      source === "bind"
        ? "The host folder now covers /data. The image’s seed.db is hidden underneath."
        : source === "volume"
          ? state.volume
            ? "The volume still holds everything from before."
            : "Docker created an empty volume and copied the image’s files into it."
          : "Nothing covers /data, so the image’s files show through.",
    );
  }

  function save() {
    if (files.includes("note.txt")) {
      setMessage("note.txt is already there.");
    } else if (canWrite(state)) {
      setState(write(state));
      setMessage("Saved note.txt. Now recreate the container.");
    } else {
      setMessage(
        "Permission denied. The app runs as user 1000 and root owns the folder.",
      );
    }
  }

  function replace() {
    setState(recreate(state));
    setMessage(
      state.source !== "none"
        ? "New container, same mount. Its files are still there."
        : state.layer.length
          ? "The note went with the old container’s writable layer."
          : "New container, same image. There was nothing to lose.",
    );
  }

  const places: [string, string[], boolean, string?][] = [
    ["Image", ["seed.db"], state.source === "none"],
    ["Writable layer", state.layer, state.source === "none"],
    ["Host folder", state.host, state.source === "bind"],
    [
      "Volume",
      state.volume ?? [],
      state.source === "volume",
      state.volume ? undefined : "not created",
    ],
  ];

  return (
    <div className="grid gap-4">
      <Choice
        label="Mounted at /data"
        options={[
          ["none", "Nothing"],
          ["bind", "Host folder"],
          ["volume", "Named volume"],
        ]}
        value={state.source}
        onChange={choose}
      />
      {state.source === "bind" && (
        <Choice
          label="Host folder belongs to"
          options={[
            ["root", "root"],
            ["1000", "User 1000"],
          ]}
          value={state.owner}
          onChange={(owner) => {
            setState({ ...state, owner });
            setMessage(
              owner === "root"
                ? "Only root can write to the folder."
                : "The numbers match, so the app can write.",
            );
          }}
        />
      )}
      <div className="lab-chart">
        <div className="font-semibold">The app sees in /data</div>
        <Files names={files} />
      </div>
      <div>
        <p className="m-0 mb-1 font-semibold">Where the files live</p>
        <dl className="m-0">
          {places.map(([name, names, inUse, empty]) => (
            <div
              key={name}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3 border-t border-(--border) py-2"
            >
              <dt>
                {name}{" "}
                {inUse && (
                  <strong className="text-sm text-(--lab-green)">
                    visible
                  </strong>
                )}
              </dt>
              <dd className="m-0">
                <Files names={names} empty={empty} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="lab-output" role="status">
        {message}
      </div>
      <div className="lab-controls">
        <button type="button" onClick={save}>
          Write note.txt
        </button>
        <button type="button" onClick={replace}>
          Recreate container
        </button>
        <button
          type="button"
          onClick={() => {
            setState(start);
            setMessage(intro);
          }}
        >
          Reset
        </button>
      </div>
      <p className="lab-caption m-0">
        The app runs as user 1000. Changing the mount starts a new container.
      </p>
    </div>
  );
}
