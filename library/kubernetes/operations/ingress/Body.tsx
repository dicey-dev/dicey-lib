"use client";
import { useState } from "react";
import { Choices, Code, Lab, Route } from "../Lab";

export function Body() {
  const [entry, setEntry] = useState(0);
  const [ready, setReady] = useState(true);
  const steps = ["Phone on the tailnet"];
  if (entry === 0) steps.push("10.96.0.8 · no route");
  if (entry === 1) steps.push("No proxy address");
  if (entry === 2)
    steps.push(
      "HTTPS · menu on the tailnet",
      "Tailscale proxy Pod",
      "Service · menu:80",
      ready ? "Ready Pod · 8080" : "No ready targets",
    );
  return (
    <>
      <p>
        The phone can reach the Linux host over Tailscale. Only the host’s own
        address is advertised. The new menu Service has a private ClusterIP.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Try an Ingress with no controller. What
        will create the phone’s HTTPS endpoint? Add the operator, then take
        every backend out of readiness.
      </p>
      <Lab title="Private HTTPS">
        <Choices
          label="Entry point"
          options={["ClusterIP alone", "Rule only", "Operator and rule"]}
          value={entry}
          onChange={setEntry}
        />
        <Choices
          label="App health"
          options={["Pods ready", "None ready"]}
          value={ready ? 0 : 1}
          onChange={(i) => setReady(!i)}
        />
        <div role="status" className="space-y-3">
          <Route steps={steps} />
          {entry === 0
            ? "The phone has no route to the Service network."
            : entry === 1
              ? "The API stores the rule. No controller is watching this class, so no proxy appears."
              : ready
                ? "The proxy accepts HTTPS and forwards the request to the menu Service."
                : "The phone can reach the proxy. The Service has nowhere to send the request."}
        </div>
      </Lab>
      <h2>Who reads the rule?</h2>
      <p>
        An <strong>Ingress</strong> describes HTTP routing. Its class identifies
        the controller responsible for making the route work. This example uses
        the Tailscale Kubernetes Operator in standalone mode, with tailnet HTTPS
        enabled and an access policy that permits the phone.
      </p>
      <Code>{`apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: menu
spec:
  ingressClassName: tailscale
  tls:
    - hosts:
        - menu
  rules:
    - http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: menu
                port:
                  number: 80`}</Code>
      <ol>
        <li>
          <strong>Provision.</strong> The operator watches the Ingress and
          creates a proxy Pod. The short TLS host supplies the device name. The
          proxy handles HTTPS for its full tailnet name.
        </li>
        <li>
          <strong>Forward.</strong> The phone opens that name on 443. The proxy
          passes HTTP to the backend Service on 80. The Service targets the app
          on 8080.
        </li>
        <li>
          <strong>Isolate the fault.</strong> Check the Ingress address and
          events, then proxy health and tailnet access. If the proxy answers but
          the app fails, inspect the Service endpoints.
        </li>
      </ol>
      <Code>{`kubectl -n demo get ingress menu
kubectl -n demo describe ingress menu`}</Code>
      <p>
        One standalone proxy remains a single point of failure even with two app
        replicas. For higher availability, examine a ProxyGroup. For new HTTP
        routing designs, also check controller support for Gateway API.
        Kubernetes has frozen the Ingress API, and existing Ingress rules remain
        supported.
      </p>
    </>
  );
}
