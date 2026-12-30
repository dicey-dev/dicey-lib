"use client";

import { useState } from "react";

export function Deeper() {
  const [mode, setMode] = useState<"easy" | "hard">("easy");
  const stunPort = 52000;
  const peerPort = mode === "easy" ? 52000 : 58412;

  return (
    <>
      <p>
        Your phone opens one local UDP socket on port <code>41641</code> and
        sends two packets through its router. The first goes to STUN, and the
        second goes to your home server.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Under a hard (symmetric) NAT, does the router reuse the public port STUN
        just saw when your phone talks to a second destination? Switch modes
        below.
      </p>

      <section className="ai-lab grid gap-4" aria-label="NAT port mapping lab">
        <div className="lab-controls" role="group" aria-label="NAT behavior">
          <button
            type="button"
            aria-pressed={mode === "easy"}
            onClick={() => setMode("easy")}
          >
            Easy NAT (endpoint-independent)
          </button>
          <button
            type="button"
            aria-pressed={mode === "hard"}
            onClick={() => setMode("hard")}
          >
            Hard NAT (endpoint-dependent)
          </button>
        </div>

        <div className="lab-chart grid gap-3 text-sm">
          <div className="flex flex-wrap justify-between gap-2 border-b border-(--border) pb-2">
            <span>Local 41641 → STUN server</span>
            <strong className="font-mono">Public port {stunPort}</strong>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span>Local 41641 → Home server</span>
            <strong
              className="font-mono"
              style={{
                color: mode === "easy" ? "var(--lab-green)" : "var(--accent)",
              }}
            >
              Public port {peerPort}
            </strong>
          </div>
        </div>

        <div className="lab-output" role="status">
          <p className="m-0">
            {mode === "easy"
              ? "Easy NAT reuses public port 52000 for every destination. The address STUN reports is the exact port your home server can reach."
              : "Hard NAT allocates a fresh port 58412 for the home server, so STUN’s report of 52000 is already stale for that peer."}
          </p>
        </div>
      </section>

      <h2>Why one easy side often helps</h2>
      <p>
        When one peer sits behind an easy NAT with permissive reply filtering,
        its public port stays steady and its firewall accepts packets from the
        hard peer’s IP on the new source port once the hard peer initiates to
        that steady port. If the easy side enforces strict port-dependent
        filtering, or if both sides randomize ports at once, simultaneous
        punching misses and Tailscale falls back to multi-port probing or DERP.
      </p>
    </>
  );
}
