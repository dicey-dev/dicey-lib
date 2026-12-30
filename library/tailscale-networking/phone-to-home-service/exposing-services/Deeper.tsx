"use client";

import { useState } from "react";

export function Deeper() {
  const [feature, setFeature] = useState<"serve" | "funnel">("serve");
  const [visitor, setVisitor] = useState<"tailnet" | "public">("public");
  const allowed = visitor === "tailnet" || feature === "funnel";

  return (
    <>
      <p>
        <code>tailscale serve</code> and <code>tailscale funnel</code> share
        almost the same syntax, yet they draw completely different security
        boundaries around your home server.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        If a stranger on the open internet visits{" "}
        <code>https://homebox.otter-pike.ts.net</code>, which command drops the
        request and which one forwards it to your app? Test both below.
      </p>

      <section
        className="ai-lab grid gap-4"
        aria-label="Serve versus Funnel access lab"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="lab-controls" role="group" aria-label="Feature">
            <button
              type="button"
              aria-pressed={feature === "serve"}
              onClick={() => setFeature("serve")}
            >
              tailscale serve
            </button>
            <button
              type="button"
              aria-pressed={feature === "funnel"}
              onClick={() => setFeature("funnel")}
            >
              tailscale funnel
            </button>
          </div>
          <div className="lab-controls" role="group" aria-label="Visitor">
            <button
              type="button"
              aria-pressed={visitor === "tailnet"}
              onClick={() => setVisitor("tailnet")}
            >
              Your tailnet phone
            </button>
            <button
              type="button"
              aria-pressed={visitor === "public"}
              onClick={() => setVisitor("public")}
            >
              Public internet visitor
            </button>
          </div>
        </div>

        <div className="lab-output" role="status">
          <p
            className="m-0 font-semibold"
            style={{
              color:
                visitor === "public" && feature === "funnel"
                  ? "var(--accent)"
                  : "var(--lab-green)",
            }}
          >
            {allowed
              ? feature === "funnel" && visitor === "public"
                ? "REACHABLE PUBLICLY · Funnel forwards public internet traffic"
                : "ALLOWED · Authenticated tailnet peer"
              : "BLOCKED · Serve answers tailnet peers only"}
          </p>
          <p className="m-0 mt-1">
            {feature === "serve"
              ? "Tailscale Serve binds strictly to your tailnet. Strangers on the public internet cannot even resolve a reachable public route to your home box."
              : "Tailscale Funnel publishes a public DNS record pointing at Tailscale ingress servers, which forward HTTPS traffic from anyone on the internet into your local service."}
          </p>
        </div>
      </section>

      <h2>When to keep Funnel off</h2>
      <p>
        Use <code>serve</code> by default for personal home services. Reach for{" "}
        <code>funnel</code> only when you deliberately want unauthenticated
        public visitors or external webhooks to hit an endpoint, and make sure
        the app behind Funnel enforces its own login or webhook signature check.
      </p>
    </>
  );
}
