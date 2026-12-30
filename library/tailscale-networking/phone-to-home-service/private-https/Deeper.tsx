"use client";

import { useState } from "react";

const ITEMS = [
  {
    label: "Hostname (homebox.otter-pike.ts.net)",
    publicLog: true,
    why: "Every public Let’s Encrypt certificate is appended to public Certificate Transparency logs so domain owners can spot unauthorized certs.",
  },
  {
    label: "Your home public IP address",
    publicLog: false,
    why: "DNS-01 validates a TXT record only. Neither the certificate nor the log contains your home router’s IP.",
  },
  {
    label: "Your 100.64.x.y tailnet IP",
    publicLog: false,
    why: "The certificate binds a DNS name, while your 100.x address lives strictly inside your private MagicDNS netmap.",
  },
  {
    label: "Your TLS private key and web pages",
    publicLog: false,
    why: "The private key never leaves homebox, and strangers cannot reach your tailnet service even if they read the hostname.",
  },
] as const;

export function Deeper() {
  const [selected, setSelected] = useState(0);
  const current = ITEMS[selected];

  return (
    <>
      <p>
        To earn browser trust, public certificate authorities publish every
        issued certificate to append-only{" "}
        <strong>Certificate Transparency (CT)</strong> logs. Turning on HTTPS
        for a Tailscale device means its <code>*.ts.net</code> hostname appears
        in those public logs.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        If a stranger reads your hostname in a public CT log, can they see your
        home IP address or open your private web app? Inspect each item below.
      </p>

      <section
        className="ai-lab grid gap-4"
        aria-label="Certificate Transparency visibility checker"
      >
        <div
          className="lab-controls"
          role="group"
          aria-label="Inspect a detail"
        >
          {ITEMS.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="lab-output" role="status">
          <p
            className="m-0 font-semibold"
            style={{
              color: current.publicLog ? "var(--accent)" : "var(--lab-green)",
            }}
          >
            {current.publicLog
              ? "Visible in public CT logs"
              : "Stays private on your tailnet"}
          </p>
          <p className="m-0 mt-1">{current.why}</p>
        </div>
      </section>

      <h2>Pick neutral names</h2>
      <p>
        Because hostnames appear in CT logs, Tailscale gives new tailnets
        randomly generated names like <code>otter-pike.ts.net</code> and avoids
        embedding personal email addresses or secret project names in machine
        hostnames.
      </p>
    </>
  );
}
