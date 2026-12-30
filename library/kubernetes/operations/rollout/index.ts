import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const rollout: Lesson = {
  slug: "rollout",
  title: "Ship a version and catch a bad rollout",
  minutes: 10,
  Body,
  takeaway:
    "Readiness decides when a replacement can take traffic and rollout limits decide when old copies can retire.",
  practice:
    "A release needs two available Pods. Both workers are full, and the surge Pod is Pending with an Insufficient cpu event. Would changing /ready help? Give a way to finish without lowering availability.",
  solution:
    "The Pod has no placement yet, so its probe has never run. Free at least one Pod’s requested resources on a suitable worker or add capacity. Then verify scheduling, readiness and rollout status.",
  recall: {
    question:
      "How do maxSurge of one and maxUnavailable of zero protect a two-replica rolling update?",
    explanation:
      "The Deployment can start a third Pod and waits for enough available replacements to retain two available copies as it scales down the old version.",
  },
  sources: [
    {
      title: "Deployment rollouts",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
      note: "Inspect rolling update limits, failed progress and revision history.",
    },
    {
      title: "Container probes",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
      note: "Compare the effects of readiness, liveness and startup failures.",
    },
    {
      title: "Application security checklist",
      url: "https://kubernetes.io/docs/concepts/security/application-security-checklist/",
      note: "Review image integrity and container privileges.",
    },
    {
      title: "kubectl quick reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
      note: "Find diff, apply, describe and log examples.",
    },
    {
      title: "Container resources",
      url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
      note: "Check CPU units, memory requests and limits.",
    },
  ],
};
