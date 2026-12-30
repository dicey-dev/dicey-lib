"use client";
import { useState } from "react";
import { Choices, Code, Lab, Route } from "../Lab";

export function Body() {
  const [fault, setFault] = useState(0);
  const [replace, setReplace] = useState(false);
  const address = replace ? "C · 10.2.0.23" : "A · 10.2.0.11";
  const targets =
    fault === 1 ? [] : fault === 2 ? [address] : [address, "B · 10.2.0.12"];
  const port = fault === 3 ? 8081 : 8080;
  return (
    <>
      <p>
        In Compose, publishing <code>9000:8080</code> lets a phone reach the app
        through the host’s port 9000. Inside the cluster, another app calls{" "}
        <code>http://menu:80</code>. The Pod it just used disappears.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Replace A with C. Which address must the
        caller change? Then try a wrong target port. Will the ready endpoints
        vanish?
      </p>
      <Lab title="New connection">
        <Choices
          label="Backend state"
          options={["Healthy", "Wrong selector", "B unready", "Wrong port"]}
          value={fault}
          onChange={setFault}
        />
        <Choices
          label="First replica"
          options={["Original A", "Replace A with C"]}
          value={Number(replace)}
          onChange={(i) => setReplace(Boolean(i))}
        />
        <div role="status" className="space-y-3">
          <Route
            steps={[
              "Client in demo",
              "menu · ClusterIP 10.96.0.8:80",
              "Selector · app=" + (fault === 1 ? "menus" : "menu"),
              targets.length
                ? "Ready targets · " + targets.length
                : "No matching Pods",
            ]}
          />
          <div className="flex flex-wrap justify-center gap-2 font-mono text-sm">
            {targets.map((t) => (
              <span className="accent" key={t}>
                {t}:{port}
              </span>
            ))}
          </div>
          {
            [
              "A new connection can use either target. The Service name and virtual IP stay the same.",
              "The Pods carry app=menu. The extra s leaves the Service with no matches.",
              "B still matches, but normally receives no new Service traffic until ready.",
              "Both Pods pass checks on 8080. Connections to 8081 fail because nothing listens there.",
            ][fault]
          }
        </div>
      </Lab>
      <h2>Separate discovery from forwarding</h2>
      <p>
        A <strong>Service</strong> gives changing Pods a stable destination. A
        normal ClusterIP Service gets an internal virtual IP. Cluster DNS
        resolves its short name for clients in the same namespace.
      </p>
      <Code>{`# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: menu
spec:
  selector:
    app: menu
  ports:
    - port: 80
      targetPort: 8080`}</Code>
      <ol>
        <li>
          <strong>Match.</strong> The Service selector picks Pods in its
          namespace. An EndpointSlice controller records their addresses, ports
          and readiness in EndpointSlices.
        </li>
        <li>
          <strong>Forward.</strong> A data plane such as kube-proxy programs
          forwarding from port 80 to an eligible Pod on 8080. The diagram shows
          the selection logic after updates settle. Packets do not visit the API
          server to look up each target.
        </li>
        <li>
          <strong>Reconnect.</strong> A lost connection can still fail during
          replacement. A fresh connection can use the new endpoint. A long-lived
          connection can keep using one backend across many HTTP requests.
        </li>
      </ol>
      <h2>Read the evidence in order</h2>
      <Code>{`kubectl -n demo apply -f service.yaml
kubectl -n demo get svc menu -o yaml
kubectl -n demo get pods --show-labels
kubectl -n demo get endpointslices \\
  -l kubernetes.io/service-name=menu -o yaml`}</Code>
      <p>
        Compare the selector with the labels. Then check each endpoint’s{" "}
        <code>conditions.ready</code> and the slice’s port against the actual
        listener. Declaring a container port alone cannot start a listener or
        publish it to the phone.
      </p>
    </>
  );
}
