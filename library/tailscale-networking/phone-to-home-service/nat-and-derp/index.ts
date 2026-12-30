import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "nat-and-derp",
  title: "Punching through NAT, and when DERP relays",
  minutes: 11,
  Body,
  takeaway:
    "Simultaneous outbound UDP probes turn stateful firewalls into direct peer-to-peer tunnels, and end-to-end encrypted DERP relays take over whenever direct UDP is blocked.",
  dive: {
    title: "Easy NAT versus hard NAT port maps",
    minutes: 4,
    Body: Deeper,
  },
  practice:
    "While visiting a corporate guest Wi-Fi that blocks all outbound UDP and only allows outbound TCP port 443, you open a private note on your home server through Tailscale. Does the page load, which path carries the packets, and can the relay operator read your note?",
  solution:
    "Yes, the page still loads.\n\nBecause outbound UDP is blocked, direct hole punching fails and Tailscale sends packets through a DERP relay over TLS on port 443.\n\nThe relay operator cannot read your note because WireGuard encrypts the packet on your phone before it ever reaches DERP.",
  recall: {
    question:
      "How can two devices behind home routers connect directly over UDP when neither router has a forwarded port?",
    explanation:
      "Both devices send outbound UDP packets toward each other’s STUN-discovered public endpoints at the same time, so each stateful firewall records an outbound flow and lets the peer’s incoming packet through as a reply.",
  },
  sources: [
    {
      title: "Tailscale — How NAT traversal works",
      url: "https://tailscale.com/blog/how-nat-traversal-works",
      note: "Follow the easy NAT, hard NAT, and simultaneous hole-punching diagrams.",
    },
    {
      title: "Tailscale Docs — DERP servers",
      url: "https://tailscale.com/docs/reference/derp-servers",
      note: "Read how DERP bootstraps connections and relays encrypted traffic on port 443.",
    },
    {
      title: "Tailscale Docs — Firewall ports",
      url: "https://tailscale.com/docs/reference/faq/firewall-ports",
      note: "Check which UDP and HTTPS ports enable direct connections versus relay fallback.",
    },
  ],
};
