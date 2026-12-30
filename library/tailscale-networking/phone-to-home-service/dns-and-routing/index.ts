import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "dns-and-routing",
  title: "MagicDNS, routes, and the life of a packet",
  minutes: 9,
  Body,
  takeaway:
    "MagicDNS resolves tailnet names locally on 100.100.100.100, and the OS routes only 100.64.0.0/10 traffic into the WireGuard tunnel while public sites stay direct.",
  dive: {
    title: "How cryptokey routing blocks IP spoofing",
    minutes: 3,
    Body: Deeper,
  },
  practice:
    "Your phone is connected to Tailscale with no exit node enabled. You open homebox.otter-pike.ts.net in one tab and news.ycombinator.com in another. Which OS interface handles each tab, and which tab makes an external DNS query?",
  solution:
    "homebox.otter-pike.ts.net is resolved locally by MagicDNS on 100.100.100.100 to a 100.64.x.y address, which matches 100.64.0.0/10 and enters tailscale0.\n\nnews.ycombinator.com uses an external DNS lookup to get a public IP, misses 100.64.0.0/10, and leaves directly through your phone’s normal Wi-Fi or cellular interface.",
  recall: {
    question:
      "Why does turning on Tailscale normally leave your regular web browsing speed unchanged while still sending *.ts.net requests to your home server?",
    explanation:
      "Tailscale adds a specific 100.64.0.0/10 route pointing to tailscale0, so only tailnet addresses enter the WireGuard tunnel while public IPs keep taking the default internet route.",
  },
  sources: [
    {
      title: "Tailscale Docs — MagicDNS",
      url: "https://tailscale.com/docs/features/magicdns",
      note: "See how short names and full *.ts.net domains map automatically to tailnet IPs.",
    },
    {
      title: "Tailscale Docs — DNS in Tailscale",
      url: "https://tailscale.com/docs/reference/dns-in-tailscale",
      note: "Check how the local 100.100.100.100 resolver intercepts tailnet lookups.",
    },
    {
      title: "WireGuard — Cryptokey Routing",
      url: "https://www.wireguard.com/",
      note: "Read the Conceptual Overview on how public keys map to allowed IP addresses.",
    },
  ],
};
