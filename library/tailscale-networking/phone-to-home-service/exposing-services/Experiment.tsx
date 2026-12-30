"use client";

import { useState } from "react";
import {
  evaluateExposure,
  type CallerRole,
  type ExposureMode,
} from "./model";

const MODES: { id: ExposureMode; label: string }[] = [
  { id: "host", label: "Host Tailscale" },
  { id: "serve", label: "Tailscale Serve" },
  { id: "per-service", label: "Per-service identity" },
];

export function Experiment() {
  const [mode, setMode] = useState<ExposureMode>("host");
  const [caller, setCaller] = useState<CallerRole>("owner");
  const view = evaluateExposure(mode, caller);
  const perService = mode === "per-service";
  const isGuest = caller === "guest";

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        <div>
          <p className="lab-heading m-0 mb-2">1 · Choose how to expose Photos and Notes</p>
          <div className="lab-controls" role="group" aria-label="Exposure mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mode === m.id}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="lab-heading m-0 mb-2">2 · Switch who opens the link</p>
          <div className="lab-controls" role="group" aria-label="Caller role">
            <button
              type="button"
              aria-pressed={caller === "owner"}
              onClick={() => setCaller("owner")}
            >
              Your phone (owner)
            </button>
            <button
              type="button"
              aria-pressed={caller === "guest"}
              onClick={() => setCaller("guest")}
            >
              Guest phone (Photos only)
            </button>
          </div>
        </div>
      </div>

      <div className="lab-chart min-w-0">
        <svg
          viewBox="0 0 560 220"
          className="w-full h-auto"
          role="img"
          aria-label={`${view.title} architecture for ${caller}`}
        >
          {/* Caller phone */}
          <rect
            x="14"
            y="76"
            width="116"
            height="68"
            rx="11"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          <text
            x="72"
            y="105"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            {isGuest ? "Guest phone" : "Your phone"}
          </text>
          <text
            x="72"
            y="125"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            {isGuest ? "Photos grant only" : "Full tailnet owner"}
          </text>

          {/* Linux Server outer frame */}
          <rect
            x="196"
            y="14"
            width="350"
            height="192"
            rx="14"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x="212"
            y="34"
            fill="var(--muted)"
            fontSize="11"
            fontWeight="700"
          >
            Linux home server
          </text>

          {!perService ? (
            <>
              {/* Single host tailscale node */}
              <line
                x1="130"
                y1="110"
                x2="212"
                y2="110"
                stroke={mode === "serve" ? "var(--lab-green)" : "var(--lab-blue)"}
                strokeWidth="3.2"
              />
              <rect
                x="212"
                y="62"
                width="136"
                height="96"
                rx="11"
                fill="var(--faint)"
                stroke={
                  mode === "serve" ? "var(--lab-green)" : "var(--lab-blue)"
                }
                strokeWidth="2.2"
              />
              <text
                x="280"
                y="88"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="12.5"
                fontWeight="700"
              >
                homebox
              </text>
              <text
                x="280"
                y="107"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="10.5"
              >
                100.64.0.4
              </text>
              <text
                x="280"
                y="128"
                textAnchor="middle"
                fill={mode === "serve" ? "var(--lab-green)" : "var(--accent)"}
                fontSize="10.5"
                fontWeight="700"
              >
                {mode === "serve" ? "HTTPS Serve proxy" : "Direct TCP ports"}
              </text>
              <text
                x="280"
                y="145"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="10"
              >
                1 shared identity
              </text>

              {/* Lines to Photos and Notes */}
              <path
                d="M 348 92 L 398 76"
                fill="none"
                stroke="var(--lab-green)"
                strokeWidth="2.4"
              />
              <path
                d="M 348 128 L 398 148"
                fill="none"
                stroke={isGuest ? "var(--accent)" : "var(--lab-green)"}
                strokeWidth="2.2"
                strokeDasharray={isGuest ? "5 4" : "none"}
              />
            </>
          ) : (
            <>
              {/* Two independent tailnet paths */}
              <path
                d="M 130 98 L 212 76"
                fill="none"
                stroke="var(--lab-green)"
                strokeWidth="3.2"
              />
              <path
                d="M 130 122 L 212 150"
                fill="none"
                stroke={isGuest ? "var(--accent)" : "var(--lab-green)"}
                strokeWidth={isGuest ? 2.2 : 3.2}
                strokeDasharray={isGuest ? "5 4" : "none"}
              />

              {/* Photos Tailscale node */}
              <rect
                x="212"
                y="46"
                width="148"
                height="62"
                rx="10"
                fill="var(--faint)"
                stroke="var(--lab-green)"
                strokeWidth="2.2"
              />
              <text
                x="286"
                y="68"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="12"
                fontWeight="700"
              >
                photos.ts.net
              </text>
              <text
                x="286"
                y="86"
                textAnchor="middle"
                fill="var(--lab-green)"
                fontSize="10.5"
                fontWeight="600"
              >
                100.64.0.21 · HTTPS 443
              </text>
              <text
                x="286"
                y="101"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="9.5"
              >
                tag:photos
              </text>

              {/* Notes Tailscale node */}
              <rect
                x="212"
                y="122"
                width="148"
                height="62"
                rx="10"
                fill="var(--faint)"
                stroke={isGuest ? "var(--accent)" : "var(--lab-green)"}
                strokeWidth="2"
              />
              <text
                x="286"
                y="144"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="12"
                fontWeight="700"
              >
                notes.ts.net
              </text>
              <text
                x="286"
                y="162"
                textAnchor="middle"
                fill={isGuest ? "var(--accent)" : "var(--lab-green)"}
                fontSize="10.5"
                fontWeight="600"
              >
                {isGuest ? "Blocked by tag grant" : "100.64.0.22 · HTTPS 443"}
              </text>
              <text
                x="286"
                y="177"
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="9.5"
              >
                tag:notes
              </text>

              <line
                x1="360"
                y1="76"
                x2="398"
                y2="76"
                stroke="var(--lab-green)"
                strokeWidth="2.2"
              />
              <line
                x1="360"
                y1="152"
                x2="398"
                y2="152"
                stroke={isGuest ? "var(--border)" : "var(--lab-green)"}
                strokeWidth="2.2"
              />
            </>
          )}

          {/* Photos app */}
          <rect
            x="398"
            y="48"
            width="132"
            height="56"
            rx="10"
            fill="var(--surface)"
            stroke="var(--lab-green)"
            strokeWidth="1.8"
          />
          <text
            x="464"
            y="72"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="700"
          >
            Photos app
          </text>
          <text
            x="464"
            y="91"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            Local port 8080
          </text>

          {/* Notes app */}
          <rect
            x="398"
            y="124"
            width="132"
            height="56"
            rx="10"
            fill="var(--surface)"
            stroke={isGuest ? "var(--border)" : "var(--ink)"}
            strokeWidth="1.6"
          />
          <text
            x="464"
            y="148"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="700"
          >
            Notes app
          </text>
          <text
            x="464"
            y="167"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            Local port 9000
          </text>
        </svg>

        <ul className="lab-legend" aria-label="Topology key">
          <li>
            <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="16"
                y2="5"
                stroke="var(--lab-green)"
                strokeWidth="3"
              />
            </svg>
            Trusted HTTPS path
          </li>
          <li>
            <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="16"
                y2="5"
                stroke="var(--lab-blue)"
                strokeWidth="3"
              />
            </svg>
            Plain HTTP over WireGuard
          </li>
          <li>
            <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="16"
                y2="5"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
            </svg>
            Restricted from guest
          </li>
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-sm">
        <div className="rounded-xl border border-(--border) bg-(--surface) p-3.5">
          <p className="m-0 font-semibold">Phone URLs</p>
          <p className="m-0 mt-1.5 font-mono text-xs break-all">
            Photos · {view.photosUrl}
          </p>
          <p className="m-0 mt-1 font-mono text-xs break-all">
            Notes · {view.notesUrl}
          </p>
          <p className="lab-caption m-0 mt-2">{view.httpsStatus}</p>
        </div>

        <div className="rounded-xl border border-(--border) bg-(--surface) p-3.5">
          <p className="m-0 font-semibold">Boundary and binding</p>
          <p className="m-0 mt-1.5 text-xs">
            <strong>Listening socket · </strong>
            {view.appBindAddress}
          </p>
          <p className="m-0 mt-1.5 text-xs">
            <strong>Access boundary · </strong>
            {view.guestBoundary}
          </p>
        </div>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0 font-semibold">{view.title}</p>
        <p className="m-0 mt-1">{view.summary}</p>
      </div>
    </div>
  );
}
