import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "exposing-services",
  title: "Host Tailscale, Serve, and per-service identities",
  minutes: 11,
  Body,
  takeaway:
    "Host Tailscale reaches raw ports, Tailscale Serve adds private HTTPS on the host identity, and per-service identities give each app its own clean HTTPS hostname and access boundary.",
  dive: {
    title: "Tailscale Serve versus Tailscale Funnel",
    minutes: 3,
    Body: Deeper,
  },
  practice:
    "You run a private finance tracker and a shared family recipe book on the same Linux box. You want to share only the recipe book with two relatives on clean HTTPS URLs, and you might move the recipe book to a different machine next year. Which of the three exposure modes fits best, and why?",
  solution:
    "Give the recipe book its own per-service Tailscale identity (for example recipes.otter-pike.ts.net with its own tag).\n\nRelatives get a clean port-443 HTTPS URL and a grant scoped strictly to that tag, so they can never reach the finance tracker or the Linux host. When you move the recipe app to a new server later, transferring its Tailscale identity keeps everyone’s bookmark working unchanged.",
  recall: {
    question:
      "What problem does a per-service Tailscale identity solve that Tailscale Serve on the host cannot solve cleanly by itself?",
    explanation:
      "It gives each service its own independent MagicDNS name on port 443, its own TLS certificate, and its own tailnet node identity so access rules and migrations stay isolated from the host and sibling apps.",
  },
  sources: [
    {
      title: "Tailscale Docs — Tailscale Serve",
      url: "https://tailscale.com/docs/features/tailscale-serve",
      note: "See how Serve terminates HTTPS and proxies loopback ports inside your tailnet.",
    },
    {
      title: "Tailscale Docs — tsnet",
      url: "https://tailscale.com/docs/features/tsnet",
      note: "Read how a service joins a tailnet as its own dedicated node with its own certificate.",
    },
    {
      title: "Tailscale Docs — Tailscale Funnel",
      url: "https://tailscale.com/docs/features/tailscale-funnel",
      note: "Contrast private tailnet Serve routing with public internet ingress.",
    },
  ],
};
