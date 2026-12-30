import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const workers: Lesson = {
  slug: "workers",
  title: "Plan for a lost worker VM",
  minutes: 9,
  Body,
  takeaway:
    "Spread replicas to survive the first instant of failure and reserve capacity to recover afterward.",
  practice:
    "Three workers run one 250m replica each. One worker fails. Each survivor has 150m spare. Can the two survivors together fit the replacement? What would you change?",
  solution:
    "Two copies keep serving, but one Pod must fit on one node. A combined 300m cannot satisfy that request when neither node has 250m. Free at least 100m on one survivor or provide another suitable worker.",
  recall: {
    question:
      "How can a cluster have enough total spare CPU and still leave a replacement Pod Pending?",
    explanation:
      "The scheduler must find a single eligible node that can satisfy all of that Pod’s resource requests.",
  },
  sources: [
    {
      title: "Create a cluster with kubeadm",
      url: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/",
      note: "Follow the bootstrap, Pod network and node join sequence.",
    },
    {
      title: "Highly available kubeadm clusters",
      url: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/",
      note: "Compare stacked and external etcd topologies.",
    },
    {
      title: "Topology spread constraints",
      url: "https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/",
      note: "Compare ScheduleAnyway with DoNotSchedule.",
    },
    {
      title: "Disruptions",
      url: "https://kubernetes.io/docs/concepts/workloads/pods/disruptions/",
      note: "Check which evictions a disruption budget can limit.",
    },
    {
      title: "Resource scheduling",
      url: "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
      note: "See how the scheduler accounts for existing requests.",
    },
  ],
};
