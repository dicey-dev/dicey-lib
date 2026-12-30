import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const scaling: Lesson = {
  slug: "scaling",
  title: "Scale Pods without running out of nodes",
  minutes: 9,
  Body,
  takeaway:
    "The HPA adjusts desired replicas, the scheduler places Pods and a separate capacity mechanism can add nodes.",
  practice:
    "Four measured Pods each use 180m and request 250m. Keep the 60% target and the two-to-six bounds. There is room for only four. What does the simplified calculation predict?",
  solution:
    "180 ÷ 250 = 72% utilization.\n4 × 72 ÷ 60 = 4.8, rounded up to 5.\n\nThe fifth Pod stays Pending until capacity changes. Verify the scheduling event before choosing a remedy.",
  recall: {
    question:
      "Why can increasing CPU requests reduce an HPA’s recommendation at the same load?",
    explanation:
      "For utilization-based scaling, a larger request makes the same measured CPU usage a smaller percentage of the request.",
  },
  sources: [
    {
      title: "Horizontal Pod Autoscaling",
      url: "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/",
      note: "Read the algorithm and the section on migrating Deployments to HPA.",
    },
    {
      title: "HPA walkthrough",
      url: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale-walkthrough/",
      note: "Follow the resource metrics prerequisite and watch the replica count change.",
    },
    {
      title: "Requests and limits",
      url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
      note: "Compare reserved CPU with runtime limits.",
    },
  ],
};
