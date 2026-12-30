"use client";

import { useState } from "react";
import { Choice } from "../../Choice";
import { build, type Change, type Order } from "./cache";

export function Deeper() {
  const [order, setOrder] = useState<Order>("source-first");
  const [change, setChange] = useState<Change>("nothing");
  const { steps, seconds } = build(order, change);
  return (
    <>
      <p>
        You fix a typo in one source file. The build reinstalls every
        dependency.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        If you copy the package files before the rest of the source, which steps
        will a typo fix rerun?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Build cache lab">
        <Choice
          label="Copy first"
          options={[
            ["source-first", "All source"],
            ["manifest-first", "Package files"],
          ]}
          value={order}
          onChange={setOrder}
        />
        <Choice
          label="What changed since the last build"
          options={[
            ["nothing", "Nothing"],
            ["source", "Source file"],
            ["dependencies", "Dependency"],
          ]}
          value={change}
          onChange={setChange}
        />
        <ol className="lab-chart m-0 grid list-none gap-2">
          {steps.map((step) => (
            <li
              key={step.command}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-3"
            >
              <span className="font-mono text-sm self-center">
                {step.command}
              </span>
              <strong
                className={
                  step.cached ? "text-(--lab-green)" : "text-(--lab-blue)"
                }
              >
                {step.cached ? "cached" : `${step.seconds} s`}
              </strong>
            </li>
          ))}
        </ol>
        <div className="lab-output" role="status">
          <strong>Rebuild time · {seconds} s</strong>
        </div>
        <p className="lab-caption m-0">
          The times are made up. Both builds start from the same cached base
          image.
        </p>
      </section>

      <h2>One miss reruns the rest</h2>
      <p>
        Each layer records changes on top of the one before it. Once a step
        misses the cache, Docker reruns it and every later step.
      </p>
      <ul>
        <li>
          <strong>COPY.</strong> Docker checks the files you copy. A changed
          file is a miss.
        </li>
        <li>
          <strong>RUN.</strong> Docker checks the command text. It won’t notice
          that a download has changed on the internet.
        </li>
      </ul>
      <h2>Order by how often things change</h2>
      <p>
        Dependencies change less often than source code. Copy the package files
        and install first, then copy the source. A typo fix now costs 16 seconds
        here, down from 76.
      </p>
    </>
  );
}
