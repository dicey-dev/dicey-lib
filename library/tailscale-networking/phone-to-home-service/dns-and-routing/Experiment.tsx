"use client";

import { useState } from "react";
import { tracePacket, type DestinationId, type TraceHop } from "./model";

const HOPS: TraceHop[] = [1, 2, 3, 4, 5];

export function Experiment() {
  const [destination, setDestination] = useState<DestinationId>("tailnet");
  const [hop, setHop] = useState<TraceHop>(1);
  const trace = tracePacket(destination, hop);

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        <div>
          <p className="lab-heading m-0 mb-2">1 · Pick a destination</p>
          <div className="lab-controls" role="group" aria-label="Destination">
            <button
              type="button"
              aria-pressed={destination === "tailnet"}
              onClick={() => setDestination("tailnet")}
            >
              homebox.otter-pike.ts.net
            </button>
            <button
              type="button"
              aria-pressed={destination === "public"}
              onClick={() => setDestination("public")}
            >
              example.org (public web)
            </button>
          </div>
        </div>

        <div>
          <p className="lab-heading m-0 mb-2">2 · Step through the hops</p>
          <div className="lab-controls items-center">
            {HOPS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={hop === n}
                onClick={() => setHop(n)}
              >
                Hop {n}
              </button>
            ))}
            <button
              type="button"
              className="primary"
              disabled={hop === 5}
              onClick={() => setHop((h) => (h < 5 ? ((h + 1) as TraceHop) : h))}
            >
              Next hop
            </button>
          </div>
        </div>
      </div>

      <div className="lab-chart grid gap-4 min-w-0">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-(--border) bg-(--surface) p-3 text-sm">
            <p className="m-0 font-semibold">DNS answer</p>
            <p className="m-0 mt-1 font-mono text-xs break-all">
              {trace.hostname} → <strong>{trace.resolvedIp}</strong>
            </p>
            <p className="lab-caption m-0 mt-1">
              Resolver · {trace.dnsResolver}
            </p>
          </div>

          <div className="rounded-xl border border-(--border) bg-(--surface) p-3 text-sm">
            <p className="m-0 font-semibold">Phone routing table</p>
            <ul className="m-0 mt-1.5 grid list-none gap-1.5 p-0 text-xs font-mono">
              {trace.routes.map((route) => (
                <li
                  key={route.prefix}
                  className="m-0 flex flex-wrap justify-between gap-2 rounded px-2 py-1"
                  style={{
                    background: route.matched
                      ? "color-mix(in srgb, var(--lab-green) 16%, var(--surface))"
                      : "transparent",
                    border: route.matched
                      ? "1px solid var(--lab-green)"
                      : "1px solid transparent",
                  }}
                >
                  <span>{route.prefix}</span>
                  <strong>{route.iface}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="m-0 mb-2 text-sm font-semibold">
            What the packet looks like at Hop {hop}
          </p>
          <div className="grid gap-2">
            {trace.layers.map((layer) => {
              const color =
                layer.tone === "tunnel"
                  ? "var(--lab-green)"
                  : layer.tone === "outer"
                    ? "var(--lab-blue)"
                    : "var(--accent)";
              return (
                <div
                  key={layer.label}
                  className="rounded-xl border bg-(--surface) px-3.5 py-2.5 text-sm"
                  style={{ borderLeft: `4px solid ${color}` }}
                >
                  <p
                    className="m-0 text-xs font-bold uppercase tracking-wider"
                    style={{ color }}
                  >
                    {layer.label}
                  </p>
                  <p className="m-0 mt-1 font-mono text-xs break-all">
                    {layer.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <ul className="lab-legend" aria-label="Packet layer key">
            <li>
              <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
                <rect width="14" height="12" rx="3" fill="var(--lab-blue)" />
              </svg>
              Outer internet transport
            </li>
            <li>
              <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
                <rect width="14" height="12" rx="3" fill="var(--lab-green)" />
              </svg>
              Tailscale and WireGuard layer
            </li>
            <li>
              <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
                <rect width="14" height="12" rx="3" fill="var(--accent)" />
              </svg>
              Inner app request
            </li>
          </ul>
        </div>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0 font-semibold">{trace.headline}</p>
        <p className="m-0 mt-1">{trace.detail}</p>
      </div>
    </div>
  );
}
