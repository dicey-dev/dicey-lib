"use client";
import { useState } from "react";
import { Choices, Code, Lab, Pod } from "../Lab";

const samples = [125, 225, 375, 600];
export function Body() {
  const [sample, setSample] = useState(0);
  const [capacity, setCapacity] = useState(4);
  const usage = samples[sample];
  const utilization = (usage / 250) * 100;
  const estimate = Math.ceil((2 * utilization) / 60);
  const desired = Math.min(6, Math.max(2, estimate));
  const pending = Math.max(0, desired - capacity);
  return (
    <>
      <p>
        Two ready menu Pods each request 250m CPU. The lunch rush pushes usage
        to 225m per Pod. The target is 60% of the request.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Choose 225m. How many copies will the
        autoscaler want? Try 375m with space for four copies.
      </p>
      <Lab title="One CPU sample">
        <div>Average CPU per Pod</div>
        <Choices
          label="Average CPU"
          options={samples.map((n) => n + "m")}
          value={sample}
          onChange={setSample}
        />
        <div>Total room for menu Pods</div>
        <Choices
          label="Total capacity"
          options={["2 Pods", "4 Pods", "6 Pods"]}
          value={capacity / 2 - 1}
          onChange={(i) => setCapacity(2 + i * 2)}
        />
        <div role="status" className="space-y-3">
          <div className="rounded-xl bg-[var(--faint)] p-4">
            <div>
              {usage}m ÷ 250m = <strong>{utilization}%</strong>
            </div>
            <div>
              2 × {utilization}% ÷ 60% → round up to {estimate}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {Array.from({ length: desired }, (_, i) => (
                <Pod key={i} ready={i < capacity}>
                  {i < 2 ? "ready" : i < capacity ? "fits" : "Pending"}
                </Pod>
              ))}
            </div>
          </div>
          <strong>
            {desired} desired · {pending} Pending
          </strong>
          <div>
            {estimate > 6 ? "The maximum caps the recommendation at six. " : ""}
            {pending
              ? "More replicas need additional worker capacity."
              : desired === 2
                ? "The existing two cover this sample."
                : "The new Pods fit. Wait for readiness before counting them as serving."}
          </div>
        </div>
      </Lab>
      <h2>Work backward from a CPU target</h2>
      <p>
        A <strong>HorizontalPodAutoscaler</strong> (HPA) adjusts the replica
        count of a workload. At 60% of 250m, the target per copy is 150m. Two
        Pods using 225m each consume 450m. If traffic divides evenly, three
        copies could share that work at 150m apiece.
      </p>
      <p>
        CPU requests define the denominator. Usage can exceed 100% of a request
        when there is spare CPU and no restrictive limit. If a container lacks a
        CPU request, the Pod’s utilization can be undefined and this CPU rule
        may fail to scale.
      </p>
      <h2>Give one controller the replica count</h2>
      <p>
        For a fixed-size Deployment, changing <code>replicas</code> from 2 to 3
        in the file and applying it adds a copy. For variable demand, first
        verify the resource metrics API, often supplied by Metrics Server. Then
        attach this policy to the Deployment in the same namespace.
      </p>
      <Code>{`# scale.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: menu
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: menu
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60`}</Code>
      <Code>{`kubectl -n demo top pods
kubectl -n demo apply -f scale.yaml
kubectl -n demo describe hpa menu
kubectl -n demo get deploy,pods`}</Code>
      <p>
        Once the HPA manages scaling, follow the ownership transfer guidance
        before removing the fixed replica count from the Deployment file.
        Reapplying a fixed value can undo an autoscaler decision. Abruptly
        deleting the field can also reset the count.
      </p>
      <h2>Read a gap between desired and ready</h2>
      <ul>
        <li>
          <strong>Unknown CPU.</strong> Check metrics availability, HPA events
          and resource requests.
        </li>
        <li>
          <strong>Five desired, four fit.</strong> Inspect the Pending Pod’s
          scheduling events. On fixed VMs, free capacity or join a worker. A
          node autoscaler needs a provider that can supply suitable machines.
        </li>
        <li>
          <strong>Six ready, still slow.</strong> Check latency, errors and
          downstream saturation. A queue or database may be the bottleneck. More
          callers can make it worse.
        </li>
      </ul>
      <p>
        The lab restarts from two measured Pods each time and shows the basic
        recommendation, bounded by the policy. Real decisions also account for
        sample timing, missing data, tolerance, rate limits and stabilization.
      </p>
    </>
  );
}
