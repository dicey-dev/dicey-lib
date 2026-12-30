"use client";

import { useState } from "react";
import { Term } from "@/components/term";
import { Choice } from "../../Choice";

const chain = ["docker CLI", "dockerd", "containerd", "shim", "web app"];
const events = {
  cli: {
    label: "Close the terminal",
    gone: ["docker CLI"],
    note: "The command only asked the daemon to do the work. A detached container keeps running.",
  },
  containerd: {
    label: "Restart containerd",
    gone: ["containerd"],
    note: "The shim is a separate process that stays with your app. containerd reconnects to it after starting again.",
  },
  dockerd: {
    label: "Stop dockerd",
    gone: ["dockerd", "web app", "shim"],
    note: "By default, dockerd shuts down its running containers as it stops.",
  },
  live: {
    label: "Stop dockerd with live restore",
    gone: ["dockerd"],
    note: "Live restore leaves containers running. dockerd picks them up again when it returns.",
  },
};
type Event = keyof typeof events;

export function Deeper() {
  const [event, setEvent] = useState<Event>("cli");
  const { gone, note } = events[event];
  return (
    <>
      <p>
        An update restarts Docker on your server. Every site goes down for a
        moment, even though the containers were healthy.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Once your app has started, does it need <code>dockerd</code> to keep
        running? Compare stopping it with and without live restore.
      </p>
      <section className="ai-lab grid gap-4" aria-label="Stop a part of Docker">
        <Choice
          label="What happens"
          options={(Object.keys(events) as Event[]).map(
            (key) => [key, events[key].label] as const,
          )}
          value={event}
          onChange={setEvent}
        />
        <ol className="lab-chart m-0 grid list-none gap-2">
          {chain.map((name) => (
            <li key={name} className="flex justify-between gap-3">
              <span className={gone.includes(name) ? "line-through muted" : ""}>
                {name}
              </span>
              <strong
                className={
                  gone.includes(name)
                    ? "text-(--lab-blue)"
                    : "text-(--lab-green)"
                }
              >
                {gone.includes(name) ? "stopped" : "running"}
              </strong>
            </li>
          ))}
        </ol>
        <div className="lab-output" role="status">
          {note}
        </div>
        <p className="lab-caption m-0">
          The list assumes a container started in the background and a separate
          containerd service.
        </p>
      </section>

      <h2>Where is runc?</h2>
      <p>
        <Term id="runc">runc</Term> is missing from the list because it exits as
        soon as your process has started.
      </p>
      <ol>
        <li>
          <strong>dockerd</strong> takes the request and works out the settings.
        </li>
        <li>
          <strong>containerd</strong> prepares the filesystem and starts a shim.
        </li>
        <li>
          The <Term id="shim">shim</Term> calls <code>runc</code> and stays to
          look after the container.
        </li>
        <li>
          <strong>runc</strong> creates the namespaces and cgroup, starts your
          process and exits.
        </li>
      </ol>

      <h2>Choosing live restore</h2>
      <p>
        The kernel runs your app without help from <code>dockerd</code>. Live
        restore uses that to keep services up while the daemon restarts. You
        can’t manage the containers until it returns.
      </p>
      <p>
        Docker supports this for patch upgrades. Its guide lists the cases where
        you should still expect to restart containers.
      </p>
    </>
  );
}
