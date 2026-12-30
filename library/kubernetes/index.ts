import type { Subject } from "@/lib/catalog";
import { operations } from "./operations";

export const kubernetes: Subject = {
  slug: "kubernetes",
  title: "Kubernetes",
  summary:
    "Follow a request from phone to Pod, then deploy and scale a web app on VMs and Amazon EKS.",
  cover: "/art/kubernetes.svg",
  modules: [operations],
};
