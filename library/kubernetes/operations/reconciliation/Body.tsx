"use client";
import { useState } from "react";
import { Choices, Lab, Pod } from "../Lab";

export function Body() {
  const [fault, setFault] = useState(0);
  const [recover, setRecover] = useState(false);
  const healthy = fault === 0 || recover;
  const replaced = fault === 2 && recover;
  return (
    <>
      <p>
        A Compose file starts a stateless menu app on one Linux host. Orders
        live elsewhere, so any copy can answer a request. In Kubernetes you ask
        for two copies.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Crash the process in Pod B, then let the
        cluster respond. Will B keep its identity? Try removing the whole Pod
        next.
      </p>
      <Lab title="Two copies wanted">
        <Choices
          label="Failure"
          options={["Healthy", "Crash process", "Remove Pod"]}
          value={fault}
          onChange={(i) => {
            setFault(i);
            setRecover(false);
          }}
        />
        <div role="status" className="space-y-3">
          <div className="rounded-xl bg-[var(--faint)] p-4">
            <div className="mb-3 flex flex-wrap justify-between gap-1 font-medium">
              Worker 1 <span>{healthy ? 2 : 1} of 2 ready</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Pod>A · ready</Pod>
              <Pod ready={healthy}>
                {!healthy
                  ? fault === 1
                    ? "B · exited"
                    : "B · gone"
                  : replaced
                    ? "C · ready"
                    : recover
                      ? "B · restarted"
                      : "B · ready"}
              </Pod>
            </div>
          </div>
          {fault === 0
            ? "One container per Pod. Both can serve."
            : recover
              ? replaced
                ? "The ReplicaSet created Pod C. It has a new identity and may get a different IP."
                : "The kubelet restarted the container inside B. Its Pod identity survived."
              : fault === 1
                ? "The container stopped. Pod B still exists."
                : "Only A remains. The desired count is still two."}
        </div>
        <button
          type="button"
          className="solid"
          onClick={() => {
            if (recover) {
              setFault(0);
              setRecover(false);
            } else setRecover(true);
          }}
          disabled={!fault}
        >
          {recover ? "Reset" : "Let the cluster respond"}
        </button>
      </Lab>
      <h2>How an instruction becomes two running copies</h2>
      <p>
        A <strong>Pod</strong> groups containers that share a network address
        and can share volumes. A worker machine, called a <strong>node</strong>,
        can host many Pods. The control plane coordinates the nodes.
      </p>
      <ol>
        <li>
          <strong>Record the goal.</strong> The command-line client, kubectl,
          sends a Deployment to the API server. The server records cluster state
          in etcd.
        </li>
        <li>
          <strong>Count the copies.</strong> The Deployment controller manages a
          ReplicaSet for the Pod template. The ReplicaSet controller creates
          missing Pods. Controllers keep comparing what exists with what you
          asked for. This loop is <strong>reconciliation</strong>.
        </li>
        <li>
          <strong>Choose a node.</strong> The scheduler assigns each new Pod to
          a suitable worker.
        </li>
        <li>
          <strong>Run the app.</strong> The node’s kubelet asks the container
          runtime to start the container. With a Deployment’s usual restart
          policy it retries a crashed process, backing off after repeated
          failures.
        </li>
      </ol>
      <h2>What one host can teach you</h2>
      <p>
        Compose restart policies can already recover a stopped container.
        Kubernetes adds a shared API for placement, releases and scaling. A
        single node makes a useful lab for those skills. If it loses power, both
        copies disappear from service together. For a few stable apps on one
        machine, weigh the extra upgrades and resource use against the
        automation you need.
      </p>
    </>
  );
}
