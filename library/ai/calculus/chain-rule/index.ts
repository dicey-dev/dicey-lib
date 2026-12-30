import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "chain-rule",
  title: "Follow a change through a prediction",
  minutes: 7,
  Body,
  takeaway:
    "Along one chain of calculations, multiply the local slopes to measure the final output’s sensitivity to the first input.",
  practice:
    "A 3 km trip took 8 minutes. At weight 3 the model predicts 9 minutes. Find the loss slope with respect to weight and estimate the effect of raising it by 0.1.",
  solution:
    "The time slope is 3. The squared miss has slope 2 × (9 − 8) = 2 per minute. Multiply to get 6.\n\nThe estimated loss increase is 6 × 0.1 = 0.6. At 9.3 minutes the actual increase is 1.69 − 1 = 0.69.",
  recall: {
    question:
      "Why does the chain rule multiply slopes along a single path from a weight to a loss?",
    explanation:
      "Each step scales the small change passed to it, so the product gives the combined sensitivity.",
  },
  sources: [
    {
      title: "3Blue1Brown — Visualizing the chain rule",
      url: "https://www.3blue1brown.com/lessons/chain-rule-and-product-rule",
      note: "Follow a small nudge through the intermediate number lines in the chain rule example.",
    },
    {
      title: "Christopher Olah — Calculus on computational graphs",
      url: "https://colah.github.io/posts/2015-08-Backprop/",
      note: "Trace the derivative along one path before looking at the branching graph.",
    },
  ],
};
