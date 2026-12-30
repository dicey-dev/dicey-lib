"use client";
import { useState } from "react";
import { Choices, Code, Lab, Pod } from "../Lab";

export function Body() {
  const [stage, setStage] = useState(0);
  const versions = [
    ["v1", "v1"],
    ["v1", "v1", "v2"],
    ["v1", "v2", "v2"],
    ["v2", "v2"],
    ["v1", "v1"],
  ][stage];
  return (
    <>
      <p>
        Menu v2 starts its web server before the menu has loaded. Its readiness
        check returns HTTP 503 until it can serve a complete menu.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Two replicas are required. Allow one extra
        Pod and zero unavailable. If the first v2 never passes its check, how
        many v1 copies stay?
      </p>
      <Lab title="Rolling update">
        <Choices
          label="Rollout snapshot"
          options={[
            "Before",
            "v2 fails",
            "v2 recovers",
            "Finish",
            "Undo failed release",
          ]}
          value={stage}
          onChange={setStage}
        />
        <div role="status" className="space-y-3">
          <div className="flex flex-wrap gap-2 rounded-xl bg-[var(--faint)] p-4">
            {versions.map((v, i) => (
              <Pod key={i} ready={i !== 2}>
                {v} · {i === 2 ? "unready" : "ready"}
              </Pod>
            ))}
          </div>
          <div>
            <strong>2 available · {versions.length} active</strong>
          </div>
          {
            [
              "The original ReplicaSet serves both copies.",
              "The extra Pod is running but unready. The rollout stalls with both old copies available.",
              "After the first v2 passes, one v1 retires. The next v2 is warming up.",
              "Both v2 copies passed. The last v1 can retire.",
              "Undo restores the previous template. The failed v2 leaves and both v1 copies remain.",
            ][stage]
          }
        </div>
      </Lab>
      <h2>Read the release plan</h2>
      <p>
        This example starts with v1. The lab assumes room for a third Pod, no
        other failures and immediate availability after readiness. It omits
        terminating Pods.
      </p>
      <p>
        All commands in this module are examples to read. Imagine an isolated
        cluster with a namespace called <code>demo</code>. A namespace groups
        resources so another team can also have a Deployment named menu. The
        image name is fictional. The app listens on port 8080 as a non-root
        user.
      </p>
      <details className="solution" open>
        <summary>menu.yaml · Deployment</summary>
        <Code>{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: menu
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: menu
  template:
    metadata:
      labels:
        app: menu
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: web
          image: registry.example/menu:v1
          securityContext:
            allowPrivilegeEscalation: false
            capabilities:
              drop: ["ALL"]
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /ready
              port: 8080
          resources:
            requests:
              cpu: 250m
              memory: 128Mi
            limits:
              memory: 256Mi`}</Code>
      </details>
      <ul>
        <li>
          <strong>Selector and template.</strong> The selector matches the label
          on each Pod. Keep that label stable across releases. Change the image
          in the template to start a rollout. Use an immutable image digest for
          a reproducible release.
        </li>
        <li>
          <strong>Capacity.</strong> Each copy requests a quarter CPU and 128
          MiB of memory. Three need 750m CPU and 384 MiB in total. Exceeding the
          memory limit can get a container killed.
        </li>
        <li>
          <strong>Health.</strong> Readiness gates traffic. A startup probe can
          give a slow app time before other probes begin. Reserve liveness
          checks for failures a restart can fix. Restarting every replica during
          a shared database outage can make recovery harder.
        </li>
      </ul>
      <h2>Check the change before and after</h2>
      <p>
        A manifest is a file that describes the desired state. The first apply
        creates the v1 Deployment. For the second release, change the image to
        v2 and repeat the sequence. Check the context for the right cluster,
        then inspect the diff. Stop if anything beyond the intended image change
        appears on the second pass.
      </p>
      <Code>{`kubectl config current-context
kubectl -n demo diff -f menu.yaml
kubectl -n demo apply -f menu.yaml
kubectl -n demo rollout status deploy/menu
kubectl -n demo get pods -l app=menu`}</Code>
      <p>
        A rollout status command can keep waiting. A second terminal might show
        this snapshot with shortened names. Which Pod would you inspect?
      </p>
      <Code>{`NAME       READY   STATUS
menu-a     1/1     Running
menu-b     1/1     Running
menu-new   0/1     Running`}</Code>
      <p>
        Start with <code>menu-new</code>. Its process runs, but its only
        container is unready. Look for a failed HTTP probe in events and a
        startup error in logs. A progress deadline reports a stall. Rollback
        requires action.
      </p>
      <Code>{`kubectl -n demo describe pod menu-new
kubectl -n demo logs menu-new -c web
kubectl -n demo rollout history deploy/menu`}</Code>
      <p>
        Confirm the previous revision is safe, including database compatibility,
        before an undo. Revert the bad image in the source file too, or the next
        apply can bring it back.
      </p>
      <Code>{`kubectl -n demo rollout undo deploy/menu
kubectl -n demo rollout status deploy/menu`}</Code>
    </>
  );
}
