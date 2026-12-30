import type { Module } from "@/lib/catalog";
import { lesson as derivatives } from "./derivatives";
import { lesson as gradients } from "./gradients";
import { lesson as chainRule } from "./chain-rule";

export const calculus: Module = {
  slug: "calculus",
  title: "Calculus for AI",
  goal: "Read a loss curve, choose a downhill step and trace how a weight changes a prediction.",
  lessons: [derivatives, gradients, chainRule],
};
