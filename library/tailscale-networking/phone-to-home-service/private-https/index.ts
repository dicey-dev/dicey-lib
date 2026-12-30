import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "private-https",
  title: "Private HTTPS without opening port 80",
  minutes: 8,
  Body,
  takeaway:
    "Tailscale proves control of your ts.net name through a public DNS-01 TXT record, letting Let’s Encrypt issue a real browser-trusted certificate with zero open router ports.",
  dive: {
    title: "What Certificate Transparency logs reveal",
    minutes: 3,
    Body: Deeper,
  },
  practice:
    "HTTPS is enabled on your tailnet and tailscale serve on homebox already proxies local port 8080 on HTTPS port 443. You first open http://100.64.0.4:8080 on your phone over 5G and the browser warns Not Secure and blocks passkeys. Was your traffic unencrypted over 5G, and what changes once you open https://homebox.otter-pike.ts.net?",
  solution:
    "Your traffic was already encrypted across 5G by WireGuard.\n\nThe browser warned because it saw plain HTTP to a raw IP and cannot see the WireGuard tunnel underneath.\n\nOpening https://homebox.otter-pike.ts.net hits the HTTPS listener that tailscale serve configured on port 443 using a Let’s Encrypt certificate issued via DNS-01 (requiring HTTPS to be enabled on the tailnet and TLS to be terminated on the host). That verified HTTPS origin removes warnings and unlocks passkeys while keeping the app private inside your tailnet.",
  recall: {
    question:
      "How can Let’s Encrypt issue a trusted HTTPS certificate for a private home server that has no open inbound ports?",
    explanation:
      "Tailscale completes a DNS-01 challenge by placing a temporary token in a public TXT record under ts.net, so Let’s Encrypt verifies domain ownership through DNS without ever connecting to the home server.",
  },
  sources: [
    {
      title: "Tailscale Docs — Set up HTTPS certificates",
      url: "https://tailscale.com/docs/how-to/set-up-https-certificates",
      note: "Follow the steps that issue and renew Let’s Encrypt certs for *.ts.net names.",
    },
    {
      title: "Let’s Encrypt — Challenge Types",
      url: "https://letsencrypt.org/docs/challenge-types/",
      note: "Compare the HTTP-01 port 80 requirement with the DNS-01 TXT record check.",
    },
  ],
};
