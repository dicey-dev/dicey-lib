import type { Module } from "@/lib/catalog";
import { lesson as systems } from "./systems";
import { lesson as training } from "./training";
import { lesson as tokens } from "./tokens";
import { lesson as attention } from "./attention";
import { lesson as memory } from "./memory";

export const firstPrinciples: Module = {
  slug: "first-principles",
  title: "From examples to language models",
  goal: "Trace a coffee delivery estimate from route to reply. Train a predictor, generate text and test what survives a fresh chat.",
  lessons: [systems, training, tokens, attention, memory],
};
