import type { Module } from "@/lib/catalog";
import { reconciliation } from "./reconciliation";
import { rollout } from "./rollout";
import { service } from "./service";
import { ingress } from "./ingress";
import { workers } from "./workers";
import { scaling } from "./scaling";
import { eks } from "./eks";

export const operations: Module = {
  slug: "operations",
  title: "Deploy and scale a web app",
  goal: "Practice a release on self-hosted VMs and Amazon EKS. Trace traffic, recover from failures and decide when to add Pods or machines. All seven labs run in your browser without a cluster.",
  lessons: [reconciliation, rollout, service, ingress, workers, scaling, eks],
};
