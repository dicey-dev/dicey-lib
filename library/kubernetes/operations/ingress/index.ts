import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const ingress: Lesson = {
  slug: "ingress",
  title: "Give the phone a private route",
  minutes: 7,
  Body,
  takeaway:
    "The Ingress declares a route, a controller arranges it and the proxy handles the phone’s traffic.",
  practice:
    "The Service changes to port 81 and still targets 8080. The phone still uses HTTPS. Which number changes in the Ingress? How would you distinguish this from a missing controller?",
  solution:
    "Change the backend Service port to 81. The phone still uses 443 and the application still listens on 8080.\n\nLook for a provisioned address, proxy and controller events. If those exist, compare the backend port with the Service before changing the app.",
  recall: {
    question: "Why can an Ingress exist without a reachable address?",
    explanation:
      "The API stores the rule even when no matching controller can provision a proxy or load balancer.",
  },
  sources: [
    {
      title: "Tailscale layer 7 routing",
      url: "https://tailscale.com/docs/kubernetes-operator/ingress/expose-workload-to-tailnet-l7",
      note: "Inspect the TLS host and path rule in the high availability example.",
    },
    {
      title: "Tailscale Operator ingress",
      url: "https://tailscale.com/docs/kubernetes-operator/ingress",
      note: "Compare standalone layer 7 proxies and highly available ProxyGroups.",
    },
    {
      title: "Kubernetes Ingress",
      url: "https://kubernetes.io/docs/concepts/services-networking/ingress/",
      note: "Read the prerequisites, paths and Ingress class sections.",
    },
  ],
};
