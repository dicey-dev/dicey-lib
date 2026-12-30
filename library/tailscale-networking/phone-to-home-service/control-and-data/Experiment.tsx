"use client";

import { useState } from "react";
import {
  describePlane,
  NETWORKS,
  PHONE_IDENTITY,
  SERVER_IDENTITY,
  type NetworkId,
  type PlaneId,
} from "./model";

const NETWORK_ORDER: NetworkId[] = ["home-wifi", "cafe-wifi", "cellular"];

export function Experiment() {
  const [network, setNetwork] = useState<NetworkId>("home-wifi");
  const [plane, setPlane] = useState<PlaneId>("data");
  const view = describePlane(network, plane);
  const controlActive = plane === "control";

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        <div>
          <p className="lab-heading m-0 mb-2">1 · Move the phone</p>
          <div className="lab-controls" role="group" aria-label="Phone network">
            {NETWORK_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={network === id}
                onClick={() => setNetwork(id)}
              >
                {NETWORKS[id].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="lab-heading m-0 mb-2">2 · Inspect a plane</p>
          <div className="lab-controls" role="group" aria-label="Network plane">
            <button
              type="button"
              aria-pressed={plane === "control"}
              onClick={() => setPlane("control")}
            >
              Control plane (netmap)
            </button>
            <button
              type="button"
              aria-pressed={plane === "data"}
              onClick={() => setPlane("data")}
            >
              Data plane (photo bytes)
            </button>
          </div>
        </div>
      </div>

      <div className="lab-chart min-w-0">
        <svg
          viewBox="0 0 560 215"
          className="w-full h-auto"
          role="img"
          aria-label={
            controlActive
              ? "Diagram showing control metadata flowing through the coordination server while the peer data path stays idle"
              : "Diagram showing encrypted WireGuard data flowing directly between phone and home server while the coordination server carries zero photo bytes"
          }
        >
          {/* Coordination server */}
          <rect
            x="175"
            y="12"
            width="210"
            height="54"
            rx="12"
            fill="var(--surface)"
            stroke={controlActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={controlActive ? 2.5 : 1.5}
          />
          <text
            x="280"
            y="34"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            Coordination server
          </text>
          <text
            x="280"
            y="53"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="11.5"
          >
            {controlActive ? "Shares keys and endpoints" : "0 photo bytes here"}
          </text>

          {/* Control paths */}
          <path
            d="M 110 132 L 220 66"
            fill="none"
            stroke={controlActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={controlActive ? 3 : 1.5}
            strokeDasharray="6 5"
          />
          <path
            d="M 450 132 L 340 66"
            fill="none"
            stroke={controlActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={controlActive ? 3 : 1.5}
            strokeDasharray="6 5"
          />

          {/* Data path */}
          <path
            d="M 176 164 L 384 164"
            fill="none"
            stroke={!controlActive ? "var(--lab-green)" : "var(--border)"}
            strokeWidth={!controlActive ? 4 : 1.5}
          />
          <rect
            x="216"
            y="147"
            width="128"
            height="32"
            rx="8"
            fill="var(--surface)"
            stroke={!controlActive ? "var(--lab-green)" : "var(--border)"}
            strokeWidth={!controlActive ? 2 : 1}
          />
          <text
            x="280"
            y="167"
            textAnchor="middle"
            fill={!controlActive ? "var(--lab-green)" : "var(--muted)"}
            fontSize="11.5"
            fontWeight="700"
          >
            {!controlActive ? "WireGuard UDP" : "Data path idle"}
          </text>

          {/* Phone node */}
          <rect
            x="16"
            y="128"
            width="160"
            height="74"
            rx="12"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          <text
            x="96"
            y="150"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13.5"
            fontWeight="700"
          >
            Phone
          </text>
          <text
            x="96"
            y="169"
            textAnchor="middle"
            fill="var(--lab-green)"
            fontSize="12"
            fontWeight="600"
          >
            {PHONE_IDENTITY.tailnetIp}
          </text>
          <text
            x="96"
            y="188"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="11"
          >
            {view.network.label}
          </text>

          {/* Home server node */}
          <rect
            x="384"
            y="128"
            width="160"
            height="74"
            rx="12"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          <text
            x="464"
            y="150"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13.5"
            fontWeight="700"
          >
            Home server
          </text>
          <text
            x="464"
            y="169"
            textAnchor="middle"
            fill="var(--lab-green)"
            fontSize="12"
            fontWeight="600"
          >
            {SERVER_IDENTITY.tailnetIp}
          </text>
          <text
            x="464"
            y="188"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="11"
          >
            {SERVER_IDENTITY.publicKey}
          </text>
        </svg>

        <ul className="lab-legend" aria-label="Diagram key">
          <li>
            <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="16"
                y2="5"
                stroke="var(--lab-blue)"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
            </svg>
            Control metadata
          </li>
          <li>
            <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="16"
                y2="5"
                stroke="var(--lab-green)"
                strokeWidth="3.5"
              />
            </svg>
            Encrypted peer data
          </li>
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div
          className="rounded-xl border bg-(--surface) p-3.5"
          style={{ borderColor: "var(--lab-blue)" }}
        >
          <p
            className="m-0 text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--lab-blue)" }}
          >
            Outer envelope · changes on move
          </p>
          <p className="m-0 mt-2 font-mono text-sm break-all">
            {view.network.outerEndpoint}
          </p>
          <p className="lab-caption m-0 mt-1.5">
            Target · {view.network.serverTarget}
          </p>
        </div>

        <div
          className="rounded-xl border bg-(--surface) p-3.5"
          style={{ borderColor: "var(--lab-green)" }}
        >
          <p
            className="m-0 text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--lab-green)" }}
          >
            Inner tunnel · stays constant
          </p>
          <p className="m-0 mt-2 font-mono text-sm">
            {PHONE_IDENTITY.tailnetIp} → {SERVER_IDENTITY.tailnetIp}
          </p>
          <p className="lab-caption m-0 mt-1.5">
            Keys · {PHONE_IDENTITY.publicKey} ↔ {SERVER_IDENTITY.publicKey}
          </p>
        </div>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0">{view.summary}</p>
        <p className="lab-caption m-0 mt-1.5">{view.network.routeNote}</p>
      </div>
    </div>
  );
}
