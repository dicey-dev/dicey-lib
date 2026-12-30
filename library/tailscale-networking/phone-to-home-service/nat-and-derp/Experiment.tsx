"use client";

import { useState } from "react";
import {
  evaluateStep,
  type HandshakeStep,
  type HomeNat,
  type PhoneNat,
} from "./model";

const PHONE_NATS: { id: PhoneNat; label: string }[] = [
  { id: "easy", label: "Easy NAT (Wi-Fi)" },
  { id: "hard", label: "Hard NAT (5G CGNAT)" },
  { id: "blocked", label: "UDP blocked" },
];

const HOME_NATS: { id: HomeNat; label: string }[] = [
  { id: "easy", label: "Easy NAT (home router)" },
  { id: "hard", label: "Hard NAT (symmetric)" },
];

const STEPS: HandshakeStep[] = [1, 2, 3, 4];

export function Experiment() {
  const [phoneNat, setPhoneNat] = useState<PhoneNat>("hard");
  const [homeNat, setHomeNat] = useState<HomeNat>("easy");
  const [step, setStep] = useState<HandshakeStep>(1);

  const state = evaluateStep(phoneNat, homeNat, step);
  const directActive = state.path === "direct" && step >= 3;
  const probeFailed = step >= 3 && state.path === "derp";

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="lab-heading m-0 mb-2">Phone network</p>
          <div className="lab-controls" role="group" aria-label="Phone NAT type">
            {PHONE_NATS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={phoneNat === option.id}
                onClick={() => setPhoneNat(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="lab-heading m-0 mb-2">Home router</p>
          <div
            className="lab-controls"
            role="group"
            aria-label="Home router NAT type"
          >
            {HOME_NATS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={homeNat === option.id}
                onClick={() => setHomeNat(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab-chart min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-semibold text-sm">
            Path ·{" "}
            <strong
              style={{
                color: directActive ? "var(--lab-green)" : "var(--lab-blue)",
              }}
            >
              {directActive ? "Direct peer-to-peer UDP" : "DERP TLS relay"}
            </strong>
          </span>
          <span className="text-sm tabular-nums muted">
            Est. RTT · {state.latencyMs} ms · End-to-end WireGuard encrypted
          </span>
        </div>

        <svg
          viewBox="0 0 560 225"
          className="w-full h-auto"
          role="img"
          aria-label={state.headline}
        >
          {/* DERP Relay */}
          <rect
            x="195"
            y="10"
            width="170"
            height="50"
            rx="11"
            fill="var(--surface)"
            stroke={!directActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={!directActive ? 2.5 : 1.5}
          />
          <text
            x="280"
            y="31"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="700"
          >
            DERP relay (TLS 443)
          </text>
          <text
            x="280"
            y="49"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="11"
          >
            Sees WireGuard ciphertext only
          </text>

          {/* Relay arcs */}
          <path
            d="M 150 130 Q 175 62 195 38"
            fill="none"
            stroke={!directActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={!directActive ? 3 : 1.4}
            strokeDasharray={!directActive ? "none" : "5 5"}
          />
          <path
            d="M 410 130 Q 385 62 365 38"
            fill="none"
            stroke={!directActive ? "var(--lab-blue)" : "var(--border)"}
            strokeWidth={!directActive ? 3 : 1.4}
            strokeDasharray={!directActive ? "none" : "5 5"}
          />

          {/* Direct path between NATs */}
          <line
            x1="210"
            y1="158"
            x2="350"
            y2="158"
            stroke={
              directActive
                ? "var(--lab-green)"
                : probeFailed
                  ? "var(--accent)"
                  : "var(--border)"
            }
            strokeWidth={directActive ? 4 : probeFailed ? 2.5 : 1.5}
            strokeDasharray={directActive ? "none" : "6 5"}
          />
          {probeFailed && (
            <text
              x="280"
              y="148"
              textAnchor="middle"
              fill="var(--accent)"
              fontSize="11.5"
              fontWeight="700"
            >
              Direct UDP dropped
            </text>
          )}
          {directActive && (
            <text
              x="280"
              y="148"
              textAnchor="middle"
              fill="var(--lab-green)"
              fontSize="11.5"
              fontWeight="700"
            >
              Direct WireGuard UDP
            </text>
          )}

          {/* Phone */}
          <rect
            x="10"
            y="128"
            width="92"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <text
            x="56"
            y="154"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            Phone
          </text>
          <text
            x="56"
            y="173"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            100.64.0.12
          </text>

          {/* Phone NAT */}
          <line
            x1="102"
            y1="158"
            x2="122"
            y2="158"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <rect
            x="122"
            y="128"
            width="88"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke={phoneNat === "easy" ? "var(--lab-green)" : "var(--accent)"}
            strokeWidth="2"
          />
          <text
            x="166"
            y="152"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="700"
          >
            Phone NAT
          </text>
          <text
            x="166"
            y="171"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            {phoneNat === "easy"
              ? "Easy NAT"
              : phoneNat === "hard"
                ? "Hard NAT"
                : "No UDP"}
          </text>

          {/* Home NAT */}
          <rect
            x="350"
            y="128"
            width="88"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke={homeNat === "easy" ? "var(--lab-green)" : "var(--accent)"}
            strokeWidth="2"
          />
          <text
            x="394"
            y="152"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="700"
          >
            Home NAT
          </text>
          <text
            x="394"
            y="171"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            {homeNat === "easy" ? "Easy NAT" : "Hard NAT"}
          </text>

          {/* Home Server */}
          <line
            x1="438"
            y1="158"
            x2="458"
            y2="158"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <rect
            x="458"
            y="128"
            width="92"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <text
            x="504"
            y="154"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="13"
            fontWeight="700"
          >
            Home box
          </text>
          <text
            x="504"
            y="173"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10.5"
          >
            100.64.0.4
          </text>
        </svg>

        <ul className="lab-legend" aria-label="Connection path key">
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
            Direct WireGuard UDP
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
            DERP encrypted relay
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
            Blocked UDP probe
          </li>
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-(--border) bg-(--surface) p-3 text-sm">
          <p className="m-0 font-semibold">Phone NAT state</p>
          <p className="m-0 mt-1 font-mono text-xs muted">{state.phoneRule}</p>
        </div>
        <div className="rounded-xl border border-(--border) bg-(--surface) p-3 text-sm">
          <p className="m-0 font-semibold">Home NAT state</p>
          <p className="m-0 mt-1 font-mono text-xs muted">{state.homeRule}</p>
        </div>
      </div>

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
          onClick={() => setStep((s) => (s < 4 ? ((s + 1) as HandshakeStep) : s))}
        >
          Next step
        </button>
      </div>

      <div className="lab-output" role="status">
        <p className="m-0 font-semibold">{state.headline}</p>
        <p className="m-0 mt-1">{state.detail}</p>
      </div>

      <p className="lab-caption m-0">
        This model assumes Easy NAT uses endpoint-independent mapping with
        permissive reply filtering. Stricter port-dependent filters may require
        multi-port probing or stay on DERP.
      </p>
    </div>
  );
}
