"use client";

import { useState } from "react";

type Venue = {
  id: string;
  label: string;
  localSubnet: string;
  classicVpnConflict: boolean;
  note: string;
};

const VENUES: Venue[] = [
  {
    id: "cafe",
    label: "Cafe Wi-Fi (192.168.1.0/24)",
    localSubnet: "192.168.1.0/24",
    classicVpnConflict: true,
    note: "The cafe uses the same 192.168.1.x range as a typical home router, so your phone cannot tell whether 192.168.1.10 is the cafe printer or your home server.",
  },
  {
    id: "office",
    label: "Office Wi-Fi (10.0.0.0/8)",
    localSubnet: "10.0.0.0/8",
    classicVpnConflict: false,
    note: "No collision with 192.168.1.x here, though a VPN using 10.x addresses would collide immediately.",
  },
  {
    id: "hotel",
    label: "Hotel Wi-Fi (192.168.1.0/24)",
    localSubnet: "192.168.1.0/24",
    classicVpnConflict: true,
    note: "Another 192.168.1.x overlap. Requests meant for home can leak onto the hotel LAN or fail silently.",
  },
];

export function Deeper() {
  const [venueId, setVenueId] = useState(VENUES[0].id);
  const venue = VENUES.find((v) => v.id === venueId) ?? VENUES[0];

  return (
    <>
      <p>
        Home routers almost always pick addresses in{" "}
        <code>192.168.1.0/24</code> or <code>10.0.0.0/8</code>. Tailscale
        picks from <code>100.64.0.0/10</code>, a block RFC 6598 reserved for
        carrier-grade NAT.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        If your home server used <code>192.168.1.10</code> over a traditional
        VPN, what happens the moment you join cafe Wi-Fi? Test the venues
        below.
      </p>

      <section className="ai-lab grid gap-4" aria-label="Address overlap lab">
        <div className="lab-controls" role="group" aria-label="Choose a venue">
          {VENUES.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={venue.id === v.id}
              onClick={() => setVenueId(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="lab-chart">
            <p className="m-0 font-semibold">Plain 192.168.1.10</p>
            <p
              className="m-0 mt-1 text-sm font-semibold"
              style={{
                color: venue.classicVpnConflict
                  ? "var(--accent)"
                  : "var(--lab-green)",
              }}
            >
              {venue.classicVpnConflict
                ? "Collision with local Wi-Fi"
                : "Clear on this network"}
            </p>
          </div>
          <div className="lab-chart">
            <p className="m-0 font-semibold">Tailscale 100.64.0.4</p>
            <p
              className="m-0 mt-1 text-sm font-semibold"
              style={{ color: "var(--lab-green)" }}
            >
              Clear on {venue.localSubnet}
            </p>
          </div>
        </div>

        <div className="lab-output" role="status">
          <p className="m-0">{venue.note}</p>
        </div>
      </section>

      <h2>Why RFC 6598 stays out of the way</h2>
      <ul>
        <li>
          <strong>Rare on local Wi-Fi.</strong> Consumer routers hand out{" "}
          <code>192.168.x.x</code>, <code>10.x.x.x</code>, or{" "}
          <code>172.16.x.x</code>, leaving <code>100.64.0.0/10</code> free on
          almost every LAN.
        </li>
        <li>
          <strong>Safe beside mobile CGNAT.</strong> Even when your mobile
          carrier uses part of <code>100.64.0.0/10</code> for your phone’s outer
          interface, Tailscale routes only the specific peer addresses you need
          or routes the carrier’s own subnet directly.
        </li>
      </ul>
    </>
  );
}
