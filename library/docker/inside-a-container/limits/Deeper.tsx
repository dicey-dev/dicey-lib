"use client";

import { useState } from "react";
import { Term } from "@/components/term";

// One minute holds 600 periods of 100 ms.
const cases = [
  {
    name: "Thumbnailer",
    limit: "0.5",
    usage: "50%",
    throttled: 590,
    diagnosis:
      "It uses its full budget in almost every period. Raise the limit or give it less work.",
  },
  {
    name: "Web app",
    limit: "1",
    usage: "30%",
    throttled: 150,
    diagnosis:
      "The average looks calm, but a quarter of the periods hit the limit. Several threads probably spend the budget in short bursts. Try fewer threads or a higher limit.",
  },
  {
    name: "Search",
    limit: "1",
    usage: "30%",
    throttled: 0,
    diagnosis:
      "The CPU limit never held it back. Look at disk, memory pressure or a slow service it depends on.",
  },
];

export function Deeper() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const c = cases[i];
  return (
    <>
      <p>
        Three services feel slow. <code>docker stats</code> shows one at 50% CPU
        and two at 30%.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Can a container that averages 30% CPU still be held back by a limit of
        one full CPU?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Diagnose throttling">
        <div className="lab-controls" role="group" aria-label="Service">
          {cases.map(({ name }, n) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === n}
              onClick={() => {
                setI(n);
                setShow(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <dl
          className="lab-chart grid grid-cols-[1fr_auto] gap-x-4 gap-y-1"
          aria-live="polite"
        >
          <dt>CPU limit</dt>
          <dd className="font-mono">{c.limit}</dd>
          <dt>Average CPU use</dt>
          <dd className="font-mono">{c.usage}</dd>
          <dt>Budget periods · nr_periods</dt>
          <dd className="font-mono">600</dd>
          <dt>Periods that ran out · nr_throttled</dt>
          <dd className="font-mono">{c.throttled}</dd>
        </dl>
        <div>Is the CPU limit slowing this service down?</div>
        <div className="lab-controls">
          <button
            type="button"
            aria-expanded={show}
            onClick={() => setShow(!show)}
          >
            {show ? "Hide diagnosis" : "Check diagnosis"}
          </button>
        </div>
        {show && <div className="lab-output">{c.diagnosis}</div>}
        <p className="lab-caption m-0">
          Made-up readings over one minute, or 600 periods of 100 ms. In{" "}
          <code>docker stats</code>, 100% means one full CPU.
        </p>
      </section>

      <h2>Averages hide bursts</h2>
      <p>
        The web app used 18 seconds of CPU time in a minute. It spent 15 of them
        in 150 periods that ran out of budget. Requests that landed there had to
        wait.
      </p>

      <h2>Read the counters</h2>
      <p>
        On a server with <Term id="cgroup">cgroup</Term> v2, a container can
        usually read its own counters.
      </p>
      <pre>
        <code>cat /sys/fs/cgroup/cpu.stat</code>
      </pre>
      <ol>
        <li>
          Read <code>nr_periods</code> and <code>nr_throttled</code> while the
          service is slow.
        </li>
        <li>Wait a minute and read both again.</li>
        <li>
          Divide the rise in throttled periods by the rise in periods. A large
          share points to the CPU limit.
        </li>
      </ol>
      <p>
        For memory, check whether <code>oom_kill</code> rises in{" "}
        <code>memory.events</code>.
      </p>
    </>
  );
}
