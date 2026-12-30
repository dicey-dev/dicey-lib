"use client";
import { useState } from "react";
import { Choices, Code, Lab, Pod } from "../Lab";

export function Body() {
  const [spread, setSpread] = useState(1);
  const [phase, setPhase] = useState(0);
  const [space, setSpace] = useState(1);
  const onA = spread ? 1 : 2;
  const onB = 2 - onA;
  const added = phase === 2 ? Math.min(space, onA) : 0;
  const serving = (phase === 0 ? onA : 0) + onB + added;
  return (
    <>
      <p>
        Two worker VMs run the menu app. VM A is about to fail. A separate
        control plane stays online. Each copy requests 250m CPU, and memory is
        plentiful.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Put both Pods on A and lose it. With 250m
        spare on B, can the cluster get back to two? Compare a split placement.
      </p>
      <Lab title="Worker placement">
        <Choices
          label="Initial placement"
          options={["Both on A", "Split replicas"]}
          value={spread}
          onChange={setSpread}
        />
        <div>Spare CPU on B before failure</div>
        <Choices
          label="Spare CPU"
          options={["0m", "250m", "500m"]}
          value={space}
          onChange={setSpace}
        />
        <Choices
          label="Failure timeline"
          options={["Before", "Lose A", "After replacement attempts"]}
          value={phase}
          onChange={setPhase}
        />
        <div role="status" className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[onA, onB + added].map((count, i) => {
              const down = i === 0 && phase > 0;
              return (
                <div
                  key={i}
                  className="grid content-start justify-items-start gap-2 rounded-xl bg-[var(--faint)] p-3"
                >
                  <strong>
                    VM {i ? "B" : "A"} · {down ? "offline" : "up"}
                  </strong>
                  {Array.from({ length: count }, (_, j) => (
                    <Pod key={j} ready={!down}>
                      {down ? "lost" : i === 1 && j >= onB ? "new" : "ready"}
                    </Pod>
                  ))}
                  {!count && "No Pods"}
                </div>
              );
            })}
          </div>
          <strong>{serving} of 2 serving</strong>
          <div>
            {phase === 0
              ? "Compare the placements at the instant A fails."
              : phase === 1
                ? "Only copies already on B can answer. Detection and eviction take time."
                : serving === 2
                  ? "All replacements fit on B. Both copies now share one failure point."
                  : 2 -
                    serving +
                    " Pending. B lacks " +
                    (2 - serving) * 250 +
                    "m of additional CPU for full recovery."}
          </div>
        </div>
      </Lab>
      <h2>Build the cluster on paper</h2>
      <p>
        For a small lab, draw one control-plane VM and two workers. Put an API
        address next to the control plane and a separate Pod network across the
        workers.
      </p>
      <ol>
        <li>
          <strong>Prepare the VMs.</strong> Plan addresses, firewall rules and
          non-overlapping host, Pod and Service networks. Choose compatible
          Kubernetes versions, a runtime such as containerd, kubelet and the
          kubeadm bootstrap tool.
        </li>
        <li>
          <strong>Start the control plane.</strong> A <code>kubeadm init</code>{" "}
          plan includes a stable API endpoint and the Pod network settings
          required by the chosen networking plugin. Install a compatible
          Container Network Interface (CNI) plugin to connect Pods across
          machines.
        </li>
        <li>
          <strong>Join workers.</strong> Each worker uses the cluster’s{" "}
          <code>kubeadm join</code> instructions. Verify node readiness, DNS and
          cross-node connectivity before applying the menu Deployment and
          Service.
        </li>
      </ol>
      <Code>{`kubectl get nodes -o wide
kubectl -n kube-system get pods`}</Code>
      <p>
        Look for Ready workers and running CoreDNS Pods. If DNS Pods stay
        Pending, inspect their scheduling events and confirm the network plugin
        is healthy. Once the cluster is ready, a first release in the demo
        namespace could look like this.
      </p>
      <Code>{`kubectl -n demo apply -f menu.yaml -f service.yaml
kubectl -n demo rollout status deploy/menu
kubectl -n demo get pods -o wide
kubectl describe node worker-b`}</Code>
      <p>
        Compare the node column of the Pod list with the placement you planned.
        Here is an abbreviated snapshot after losing A and attempting
        replacements.
      </p>
      <Code>{`NAME     STATUS    NODE
menu-c   Running   worker-b
menu-d   Pending   <none>`}</Code>
      <p>
        The blank placement points to scheduling. Check the events from{" "}
        <code>kubectl -n demo describe pod menu-d</code>. If they report
        insufficient CPU, compare the node’s allocatable CPU with the requests
        already assigned to it.
      </p>
      <h2>Keep a place for the replacement</h2>
      <p>
        For two copies on A, losing A creates 500m of demand. With only 250m
        free on B, one replacement fits. The scheduler compares requests with
        allocatable capacity left after other workloads. Low CPU use right now
        can be misleading.
      </p>
      <p>
        To encourage splitting, add this under <code>spec.template.spec</code>{" "}
        in the Deployment. The lab assumes a soft preference and shows settled
        replacements after eviction.
      </p>
      <Code>{`topologySpreadConstraints:
  - maxSkew: 1
    topologyKey: kubernetes.io/hostname
    whenUnsatisfiable: ScheduleAnyway
    labelSelector:
      matchLabels:
        app: menu`}</Code>
      <p>
        With this preference, the scheduler favors a more even distribution
        where possible. For a planned drain, a PodDisruptionBudget with{" "}
        <code>minAvailable: 1</code> can limit voluntary evictions. It cannot
        prevent a VM crash.
      </p>
      <p>
        Two VMs on one physical server still share its power supply. For higher
        availability, separate failure domains and plan for control-plane loss
        too. A common kubeadm design uses three control-plane machines with
        stacked etcd behind a stable API load balancer. Schedule upgrades, back
        up etcd and test restores separately from application data recovery.
      </p>
    </>
  );
}
