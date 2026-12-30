"use client";

import { useState } from "react";

export function Deeper() {
  const [claimedIp, setClaimedIp] = useState<"100.64.0.12" | "100.64.0.99">(
    "100.64.0.12",
  );
  const allowed = claimedIp === "100.64.0.12";

  return (
    <>
      <p>
        WireGuard pairs every peer’s cryptographic public key with its allowed
        inner IP address in a lookup table called{" "}
        <strong>cryptokey routing</strong>. Your phone’s key{" "}
        <code>wg-phone-9f2a</code> is mapped exclusively to{" "}
        <code>100.64.0.12</code>, while your admin laptop owns{" "}
        <code>100.64.0.99</code>.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        If a compromised phone signs a valid WireGuard packet with{" "}
        <code>wg-phone-9f2a</code> yet stamps the inner source IP as{" "}
        <code>100.64.0.99</code>, will the home server accept it? Test both
        source headers below.
      </p>

      <section
        className="ai-lab grid gap-4"
        aria-label="Cryptokey routing spoof check"
      >
        <div className="lab-controls" role="group" aria-label="Inner source IP">
          <button
            type="button"
            aria-pressed={claimedIp === "100.64.0.12"}
            onClick={() => setClaimedIp("100.64.0.12")}
          >
            Claim 100.64.0.12 (phone’s own IP)
          </button>
          <button
            type="button"
            aria-pressed={claimedIp === "100.64.0.99"}
            onClick={() => setClaimedIp("100.64.0.99")}
          >
            Spoof 100.64.0.99 (admin laptop IP)
          </button>
        </div>

        <div className="lab-chart grid gap-2 text-sm font-mono">
          <div className="flex flex-wrap justify-between gap-2">
            <span>Signing key</span>
            <strong>wg-phone-9f2a</strong>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span>Allowed IP for key</span>
            <strong>100.64.0.12/32</strong>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-(--border) pt-2">
            <span>Homebox decision</span>
            <strong
              style={{
                color: allowed ? "var(--lab-green)" : "var(--accent)",
              }}
            >
              {allowed ? "ACCEPTED · delivered to socket" : "DROPPED · key mismatch"}
            </strong>
          </div>
        </div>

        <div className="lab-output" role="status">
          <p className="m-0">
            {allowed
              ? "The decrypted inner source IP matches the exact allowed IP for wg-phone-9f2a, so homebox delivers the packet."
              : "Even though the WireGuard envelope decrypted cleanly, 100.64.0.99 does not belong to wg-phone-9f2a. WireGuard silently drops the spoofed packet before any app sees it."}
          </p>
        </div>
      </section>

      <h2>Why identity and IP become one</h2>
      <p>
        On an ordinary LAN, any device can forge another machine’s IP address.
        Inside WireGuard, the allowed-IP table works in reverse on inbound
        packets too, so a source IP like <code>100.64.0.12</code> is backed by
        cryptographic proof of the sender’s private key.
      </p>
    </>
  );
}
