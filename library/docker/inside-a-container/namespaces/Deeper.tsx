"use client";

import { useState } from "react";
import { Term } from "@/components/term";
import { Choice } from "../../Choice";
import { compare, processes, type Name } from "./compare";

const notes: Record<Name, string> = {
  exec: "Every ID matches. docker exec starts a new process inside the namespaces that already exist.",
  database:
    "A separate container gets its own process, file and network views. The user namespace still matches.",
  helper:
    "Only the network matches, along with the user namespace. Both containers share one localhost and keep separate files.",
  host: "Only the user namespace matches. By default, user 0 in the container is also user 0 on the host.",
};

export function Deeper() {
  const [other, setOther] = useState<Name>("database");
  return (
    <>
      <p>
        Every <Term id="namespace">namespace</Term> has an ID. When two
        processes show the same ID, they share that view. The{" "}
        <Term id="user-namespace">user namespace</Term> in this table maps user
        IDs in a container to user IDs on the host.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        You open a shell with <code>docker exec</code>. How many of the web
        app’s namespaces will it share?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Compare namespace IDs">
        <Choice
          label="Compare the web app with"
          options={(Object.keys(processes) as Name[]).map(
            (name) => [name, processes[name].label] as const,
          )}
          value={other}
          onChange={setOther}
        />
        <div className="lab-chart">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="pb-2 pr-2">View</th>
                <th className="pb-2 pr-2">Web app</th>
                <th className="pb-2">{processes[other].label}</th>
              </tr>
            </thead>
            <tbody>
              {compare(other).map((row) => (
                <tr key={row.view} className="border-t border-(--border)">
                  <th className="py-2 pr-2 font-semibold">{row.view}</th>
                  <td className="py-2 pr-2 font-mono">{row.web}</td>
                  <td className="py-2">
                    <span className="font-mono">{row.other}</span>{" "}
                    <strong
                      className={
                        row.same ? "text-(--lab-green)" : "text-(--lab-blue)"
                      }
                    >
                      {row.same ? "same" : "different"}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lab-output" role="status">
          {notes[other]}
        </div>
        <p className="lab-caption m-0">
          The IDs are shortened and made up. The helper runs with{" "}
          <code>network_mode: &quot;service:web&quot;</code> in Compose.
        </p>
      </section>

      <h2>Read the IDs yourself</h2>
      <p>
        Linux lists each process’s namespaces under <Term id="proc">/proc</Term>
        . This prints the ID of its network namespace.
      </p>
      <pre>
        <code>sudo readlink /proc/4312/ns/net</code>
      </pre>
      <p>
        Swap in a PID from your own machine. <code>lsns</code> lists every
        namespace along with a process that uses it.
      </p>

      <h2>Joining and creating</h2>
      <ul>
        <li>
          <strong>Join.</strong> <code>nsenter</code> and{" "}
          <code>docker exec</code> put a new process into namespaces that
          already exist.
        </li>
        <li>
          <strong>Create.</strong> <code>unshare</code> and{" "}
          <code>docker run</code> start a process in new ones.
        </li>
        <li>
          <strong>Mix.</strong> The helper joins one namespace and creates the
          rest. A network sidecar works this way.
        </li>
      </ul>
    </>
  );
}
