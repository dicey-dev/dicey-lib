"use client";

import { useState } from "react";
import {
  evaluateChallenge,
  type CertStep,
  type ChallengeKind,
} from "./model";

const STEPS: CertStep[] = [1, 2, 3, 4];

export function Experiment() {
  const [kind, setKind] = useState<ChallengeKind>("http-01");
  const [step, setStep] = useState<CertStep>(1);
  const state = evaluateChallenge(kind, step);

  const dnsActive = kind === "dns-01" && step >= 2;
  const httpBlocked = kind === "http-01" && step >= 3;
  const certReady = state.succeeded;

  return (
    <div className="grid gap-4">
      <div className="grid gap-3">
        <div>
          <p className="lab-heading m-0 mb-2">1 · Choose a verification method</p>
          <div
            className="lab-controls"
            role="group"
            aria-label="ACME challenge type"
          >
            <button
              type="button"
              aria-pressed={kind === "http-01"}
              onClick={() => setKind("http-01")}
            >
              HTTP-01 (public port 80)
            </button>
            <button
              type="button"
              aria-pressed={kind === "dns-01"}
              onClick={() => setKind("dns-01")}
            >
              DNS-01 (Tailscale ts.net)
            </button>
          </div>
        </div>

        <div>
          <p className="lab-heading m-0 mb-2">2 · Step through issuance</p>
          <div className="lab-controls items-center">
            {STEPS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={step === s}
                onClick={() => setStep(s)}
              >
                Step {s}
              </button>
            ))}
            <button
              type="button"
              className="primary"
              disabled={step === 4}
              onClick={() => setStep((s) => (s < 4 ? ((s + 1) as CertStep) : s))}
            >
              Next step
            </button>
          </div>
        </div>
      </div>

      <div className="lab-chart min-w-0">
        <svg
          viewBox="0 0 560 220"
          className="w-full h-auto"
          role="img"
          aria-label={state.headline}
        >
          {/* Public DNS */}
          <rect
            x="195"
            y="12"
            width="170"
            height="54"
            rx="11"
            fill="var(--surface)"
            stroke={dnsActive ? "var(--lab-green)" : "var(--border)"}
            strokeWidth={dnsActive ? 2.5 : 1.5}
          />
          <text
            x="280"
            y="34"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="700"
          >
            Public ts.net DNS
          </text>
          <text
            x="280"
            y="52"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            {dnsActive ? "TXT _acme-challenge set" : "No challenge record"}
          </text>

          {/* DNS-01 lines */}
          <path
            d="M 110 132 Q 145 62 195 39"
            fill="none"
            stroke={dnsActive ? "var(--lab-green)" : "var(--border)"}
            strokeWidth={dnsActive ? 3 : 1.4}
            strokeDasharray={dnsActive ? "none" : "5 5"}
          />
          <path
            d="M 450 132 Q 415 62 365 39"
            fill="none"
            stroke={
              kind === "dns-01" && step >= 3
                ? "var(--lab-green)"
                : "var(--border)"
            }
            strokeWidth={kind === "dns-01" && step >= 3 ? 3 : 1.4}
            strokeDasharray={kind === "dns-01" && step >= 3 ? "none" : "5 5"}
          />

          {/* HTTP-01 direct line blocked at router */}
          <line
            x1="390"
            y1="160"
            x2="265"
            y2="160"
            stroke={httpBlocked ? "var(--accent)" : "var(--border)"}
            strokeWidth={httpBlocked ? 3 : 1.4}
            strokeDasharray="6 4"
          />
          {httpBlocked && (
            <text
              x="328"
              y="147"
              textAnchor="middle"
              fill="var(--accent)"
              fontSize="11"
              fontWeight="700"
            >
              Port 80 blocked
            </text>
          )}

          {/* Homebox */}
          <rect
            x="16"
            y="128"
            width="156"
            height="66"
            rx="11"
            fill="var(--surface)"
            stroke={certReady ? "var(--lab-green)" : "var(--ink)"}
            strokeWidth={certReady ? 2.5 : 1.6}
          />
          <text
            x="94"
            y="151"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            Homebox
          </text>
          <text
            x="94"
            y="169"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            Private key stays local
          </text>
          <text
            x="94"
            y="185"
            textAnchor="middle"
            fill={certReady ? "var(--lab-green)" : "var(--muted)"}
            fontSize="10.5"
            fontWeight="700"
          >
            {certReady ? "HTTPS padlock ready" : "100.64.0.4"}
          </text>

          {/* Closed Router */}
          <line
            x1="172"
            y1="160"
            x2="205"
            y2="160"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
          <rect
            x="205"
            y="134"
            width="60"
            height="54"
            rx="9"
            fill="var(--surface)"
            stroke={httpBlocked ? "var(--accent)" : "var(--border)"}
            strokeWidth="2"
          />
          <text
            x="235"
            y="158"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="11"
            fontWeight="700"
          >
            Router
          </text>
          <text
            x="235"
            y="174"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10"
          >
            Closed
          </text>

          {/* Let's Encrypt */}
          <rect
            x="390"
            y="128"
            width="154"
            height="66"
            rx="11"
            fill="var(--surface)"
            stroke={
              certReady
                ? "var(--lab-green)"
                : httpBlocked
                  ? "var(--accent)"
                  : "var(--lab-blue)"
            }
            strokeWidth="2"
          />
          <text
            x="467"
            y="153"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            Let’s Encrypt
          </text>
          <text
            x="467"
            y="173"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            Public CA
          </text>
        </svg>

        <ul className="lab-legend" aria-label="Certificate flow key">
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
            DNS-01 verification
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
            Blocked inbound HTTP-01
          </li>
        </ul>

        <p className="m-0 mt-3 rounded-lg bg-(--surface) px-3 py-2 font-mono text-xs break-all border border-(--border)">
          {state.recordText}
        </p>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0 font-semibold">{state.headline}</p>
        <p className="m-0 mt-1">{state.detail}</p>
      </div>
    </div>
  );
}
