import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const reconciliation: Lesson = {
  slug: "reconciliation",
  title: "Who replaces a failed Pod?",
  minutes: 6,
  Body,
  takeaway:
    "Find out whether the container stopped, the Pod disappeared or the whole node failed before predicting recovery.",
  practice:
    "A one-node cluster has three ready menu Pods. A process exits in one. Later the node loses power. How many copies can answer immediately in each case, and who can repair the failure?",
  solution:
    "Two can still answer after the process exits. The kubelet can restart the container in the same Pod.\n\nZero can answer after power loss. A replacement needs a working control plane and a live node with space. More replicas on that host cannot supply either.",
  recall: {
    question:
      "Why can a Deployment replace a Pod even after the original kubectl command exits?",
    explanation:
      "Controllers keep comparing the stored desired state with the Pods they observe and create replacements when copies are missing.",
  },
  sources: [
    {
      title: "Kubernetes components",
      url: "https://kubernetes.io/docs/concepts/overview/components/",
      note: "Follow the split between control plane and node components.",
    },
    {
      title: "Pod lifecycle",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/",
      note: "Compare container restarts with Pod replacement.",
    },
    {
      title: "Deployments",
      url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
      note: "Trace the ownership chain from a Deployment to its ReplicaSets.",
    },
  ],
};
