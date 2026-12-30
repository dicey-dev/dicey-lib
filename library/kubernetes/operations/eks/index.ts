import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const eks: Lesson = {
  slug: "eks",
  title: "Run the same release on Amazon EKS",
  minutes: 10,
  Body,
  takeaway:
    "On EKS, check Kubernetes readiness, worker capacity and load balancer health separately.",
  practice:
    "The HPA wants five replicas, all five are Ready and the ALB checks /ready successfully. An office client in the VPC can read the menu. A phone with no VPC route times out. What would you check before scaling?",
  solution:
    "The working client confirms the app can serve through the ALB. Check the phone’s DNS, private route and access policy. An internal ALB needs network reachability. A separate authorized Tailscale Ingress could offer a private path without making the ALB public.",
  recall: {
    question:
      "How can a Pod be Ready in EKS while the ALB reports an unhealthy target?",
    explanation:
      "Kubernetes and the load balancer run separate checks, so a wrong ALB path, port or network rule can fail even when the Pod passes readiness.",
  },
  sources: [
    {
      title: "Amazon EKS architecture",
      url: "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html",
      note: "Compare standard EKS responsibilities with Auto Mode.",
    },
    {
      title: "EKS with managed nodes",
      url: "https://docs.aws.amazon.com/eks/latest/userguide/getting-started-console.html",
      note: "Trace VPC, cluster, worker and cleanup steps.",
    },
    {
      title: "Application load balancing on EKS",
      url: "https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html",
      note: "Compare IP and instance targets and check subnet requirements.",
    },
    {
      title: "ALB controller annotations",
      url: "https://kubernetes-sigs.github.io/aws-load-balancer-controller/latest/guide/ingress/annotations/",
      note: "Look up the health check path, listener and certificate settings.",
    },
    {
      title: "ALB target health",
      url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
      note: "Use the reason codes to distinguish a response mismatch from a timeout.",
    },
    {
      title: "Cluster Autoscaler on EKS",
      url: "https://docs.aws.amazon.com/eks/latest/best-practices/cas.html",
      note: "Review node group discovery, permissions and scaling tradeoffs.",
    },
    {
      title: "EKS Pod Identity",
      url: "https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html",
      note: "Check the association between a service account and an IAM role.",
    },
  ],
};
