import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "control-and-data",
  title: "Two planes and two addresses",
  minutes: 9,
  Body,
  takeaway:
    "The coordination server shares keys and outer endpoints so peers can keep talking over stable 100.x addresses while your data stays off the control server.",
  dive: {
    title: "Why 100.64.0.0/10 avoids Wi-Fi collisions",
    minutes: 3,
    Body: Deeper,
  },
  practice:
    "Your laptop connects to a Linux server at 100.64.0.4 while you sit on home Wi-Fi. You close the lid, walk to a library, and reconnect to library Wi-Fi. Which address stays the same, which address changes, and which server tells your home box where to find the laptop now?",
  solution:
    "The laptop’s inner Tailscale IP (for example 100.64.0.12) and WireGuard public key stay the same.\n\nIts outer IP and UDP port change to the library router’s public endpoint. The laptop sends that updated endpoint to Tailscale’s coordination server, which pushes the fresh netmap entry to your home server so encrypted WireGuard packets can resume.",
  recall: {
    question:
      "Why can your phone switch from Wi-Fi to 5G without changing its 100.x address or sending your file transfers through the coordination server?",
    explanation:
      "The coordination server only syncs keys and new outer IP-and-port endpoints in the netmap, while encrypted WireGuard packets carry the unchanged inner 100.x addresses between the peers.",
  },
  sources: [
    {
      title: "Tailscale — How Tailscale works",
      url: "https://tailscale.com/blog/how-tailscale-works",
      note: "Compare the control plane diagram with the peer-to-peer WireGuard data plane.",
    },
    {
      title: "Tailscale Docs — Tailscale IP addresses",
      url: "https://tailscale.com/docs/concepts/tailscale-ip-addresses",
      note: "See how 100.64.0.0/10 addresses stay stable across networks.",
    },
    {
      title: "IETF RFC 6598 — Shared Address Space",
      url: "https://datatracker.ietf.org/doc/html/rfc6598",
      note: "Check why 100.64.0.0/10 was reserved separately from RFC 1918 LAN blocks.",
    },
  ],
};
