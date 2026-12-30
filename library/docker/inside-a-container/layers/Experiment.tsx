"use client";

import { useState } from "react";
import {
  files,
  imageSize,
  visible,
  writableSize,
  type Path,
  type Writable,
} from "./model";

const intro = "The writable layer is empty. Edit or delete a file.";

export function Experiment() {
  const [writable, setWritable] = useState<Writable>({});
  const [message, setMessage] = useState(intro);
  const shown = visible(writable);

  function change(path: Path, size: number, to: "copy" | "whiteout") {
    if (writable[path] === "whiteout") return;
    setWritable({ ...writable, [path]: to });
    setMessage(
      to === "whiteout"
        ? `A marker now hides ${path}. The image still holds all ${size} MB.`
        : writable[path] === "copy"
          ? "The copy is already here. This edit changes it in place."
          : `One changed line copied the whole file up. The container grew by ${size} MB.`,
    );
  }

  return (
    <div className="grid gap-4">
      <div>
        <div className="mb-2 font-semibold">The container sees</div>
        <ul className="m-0 list-none p-0">
          {files.map(({ path, size }) => {
            const gone = !shown.some((f) => f.path === path);
            return (
              <li
                key={path}
                className="flex flex-wrap items-center justify-between gap-2 border-t border-(--border) py-2"
              >
                <span
                  className={`font-mono text-sm ${gone ? "line-through muted" : ""}`}
                >
                  {path}
                  {gone && <span className="sr-only"> deleted</span>}
                </span>
                <span className="lab-controls">
                  <button
                    type="button"
                    aria-disabled={gone}
                    style={gone ? { opacity: 0.5 } : undefined}
                    aria-label={`Edit ${path}`}
                    onClick={() => change(path, size, "copy")}
                  >
                    Edit a line
                  </button>
                  <button
                    type="button"
                    aria-disabled={gone}
                    style={gone ? { opacity: 0.5 } : undefined}
                    aria-label={`Delete ${path}`}
                    onClick={() => change(path, size, "whiteout")}
                  >
                    Delete
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="grid gap-1.5">
        <div className="font-semibold">What is on disk</div>
        <div className="rounded-lg border-2 border-dashed border-(--lab-green) p-3">
          <div className="flex justify-between gap-2">
            <strong>Writable layer</strong>
            <span className="tabular-nums">{writableSize(writable)} MB</span>
          </div>
          <ul className="m-0 list-none p-0 font-mono text-sm">
            {files
              .filter((f) => writable[f.path])
              .map((f) => (
                <li key={f.path}>
                  {writable[f.path] === "copy"
                    ? `${f.path} · copy, ${f.size} MB`
                    : `${f.path} · deleted marker`}
                </li>
              ))}
          </ul>
        </div>
        {["App", "Base"].map((layer) => (
          <div key={layer} className="lab-chart">
            <div className="flex justify-between gap-2">
              <strong>{layer} layer</strong>
              <span className="lab-caption">read-only</span>
            </div>
            <ul className="m-0 list-none p-0 font-mono text-sm">
              {files
                .filter((f) => f.layer === layer)
                .map((f) => (
                  <li key={f.path}>
                    {f.path} · {f.size} MB
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div className="flex justify-between gap-2 pt-1 font-semibold">
          <span>Image size</span>
          <span className="tabular-nums">{imageSize} MB</span>
        </div>
      </div>

      <div className="lab-output" role="status">
        {message}
      </div>
      <div className="lab-controls">
        <button
          type="button"
          onClick={() => {
            setWritable({});
            setMessage(
              "The new container starts with an empty writable layer. Earlier edits and markers are gone.",
            );
          }}
        >
          Recreate container
        </button>
      </div>
    </div>
  );
}
