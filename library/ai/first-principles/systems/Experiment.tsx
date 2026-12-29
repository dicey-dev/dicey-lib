"use client";

import { useState } from "react";
import { Bike, MessageCircle, Route } from "lucide-react";

// A schematic city. Each path has a fixed distance and a different crossing.
function Map({ closed }: { closed: boolean }) {
  const short = "M46 142H133V92H333V63H434";
  const long = "M46 142H133V192H368V63H434";
  return (
    <svg
      viewBox="0 0 480 238"
      className="w-full rounded-xl"
      role="img"
      aria-label={
        closed
          ? "The 3 km bridge route is closed. The courier takes the 5 km southern route."
          : "The courier takes the shorter 3 km route over the bridge."
      }
    >
      <rect width="480" height="238" fill="#edf1f7" />
      <g fill="#dde3ee">
        <rect x="10" y="12" width="110" height="68" rx="8" />
        <rect x="145" y="12" width="73" height="68" rx="8" />
        <rect x="350" y="12" width="112" height="39" rx="8" />
        <rect x="380" y="77" width="82" height="101" rx="8" />
        <rect x="277" y="110" width="77" height="69" rx="8" />
        <rect x="145" y="105" width="62" height="74" rx="8" />
        <rect x="10" y="154" width="109" height="70" rx="8" />
      </g>
      <path
        fill="#cde4df"
        d="M0 4h85q7 0 7 7v47Q93 77 64 80H0ZM390 110h90v72h-90Z"
      />
      <path
        d="M269 -10C290 54 214 120 242 163S274 200 264 246"
        stroke="#9cc3e4"
        strokeWidth="35"
        fill="none"
      />
      <g stroke="#ffffff" strokeWidth="12" fill="none">
        <path d="M0 92H480M0 142H210M0 192H480M333 0v238M133 0v238M368 0v238M46 84v154M433 0v110" />
        <path d={long} />
        <path d={short} />
      </g>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path
          d={closed ? short : long}
          stroke="#7e899c"
          strokeWidth="3"
          strokeDasharray="3 8"
        />
        <path d={closed ? long : short} stroke="#16746e" strokeWidth="7" />
      </g>
      <circle
        cx="46"
        cy="142"
        r="10"
        fill="#16746e"
        stroke="#ffffff"
        strokeWidth="4"
      />
      <circle
        cx="434"
        cy="63"
        r="10"
        fill="#2451b2"
        stroke="#ffffff"
        strokeWidth="4"
      />
      {closed && (
        <g transform="translate(248 92)">
          <circle r="15" fill="#be3455" />
          <path d="M-6 -6l12 12m0 -12L-6 6" stroke="white" strokeWidth="4" />
        </g>
      )}
      <g fontSize="18" fontWeight="700" fill="#1a202c" textAnchor="middle">
        <text x="52" y="126">
          Café
        </text>
        <text x="425" y="40">
          Home
        </text>
        <text x="184" y="69">
          3 km
        </text>
        <text x="309" y="221">
          5 km
        </text>
      </g>
    </svg>
  );
}

export function Experiment() {
  const [closed, setClosed] = useState(false);
  const [brief, setBrief] = useState(false);
  const distance = closed ? 5 : 3;
  const minutes = distance * 4;
  return (
    <div className="grid gap-5">
      <div className="flex justify-between items-center gap-2">
        <span className="lab-heading">The courier’s route</span>
        <button
          type="button"
          onClick={() => {
            setClosed(false);
            setBrief(false);
          }}
        >
          Reset
        </button>
      </div>
      <Map closed={closed} />
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <div>
          <div className="font-semibold mb-2">Bridge</div>
          <div className="lab-controls" role="group" aria-label="Bridge">
            <button
              type="button"
              aria-pressed={!closed}
              onClick={() => setClosed(false)}
            >
              Open
            </button>
            <button
              type="button"
              aria-pressed={closed}
              onClick={() => setClosed(true)}
            >
              Closed
            </button>
          </div>
        </div>
        <div>
          <div className="font-semibold mb-2">Reply style</div>
          <div className="lab-controls" role="group" aria-label="Reply style">
            <button
              type="button"
              aria-pressed={!brief}
              onClick={() => setBrief(false)}
            >
              Friendly
            </button>
            <button
              type="button"
              aria-pressed={brief}
              onClick={() => setBrief(true)}
            >
              Brief
            </button>
          </div>
        </div>
      </div>
      <div
        className="grid gap-3 lab-chart"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex gap-3 items-center">
          <Route className="shrink-0" size={21} />
          <span>Shortest open route</span>
          <strong className="ml-auto whitespace-nowrap">{distance} km</strong>
        </div>
        <div className="flex gap-3 items-center">
          <Bike className="shrink-0" size={21} />
          <span>At 4 min per km</span>
          <strong className="ml-auto whitespace-nowrap">{minutes} min</strong>
        </div>
        <div className="flex gap-3 border-t border-[var(--border)] pt-3 text-[var(--lab-green)]">
          <MessageCircle className="shrink-0 mt-0.5" size={21} />
          <strong>
            {brief
              ? `ETA ≈ ${minutes} min.`
              : `Your coffee is on its way! Expect it in about ${minutes} minutes.`}
          </strong>
        </div>
      </div>
      <div className="lab-output">
        {brief
          ? "Same route, same estimate. Only the wording changed."
          : closed
            ? "The extra 2 km add 8 minutes."
            : "Try closing the bridge, then switch to Brief."}
      </div>
      <div className="lab-caption">
        This simulation uses two routes and fixed replies to stand in for a
        language model.
      </div>
    </div>
  );
}
