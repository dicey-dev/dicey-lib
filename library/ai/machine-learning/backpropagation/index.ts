import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "backpropagation",
  title: "How an early layer gets its gradient",
  minutes: 8,
  Body,
  takeaway:
    "Backpropagation carries loss slopes backward through saved intermediate values so an optimizer can update the weights.",
  practice:
    "For the same 2 km ride, set a = 2 and b = 1. Use h = ReLU(2 × a), k = ReLU(h × b), time = k + 2 and loss = (time − 8)². Which weight now has the larger gradient magnitude?",
  solution:
    "The hidden values are 4 and 4. Time is 6, so the loss slope at the output is −4 and both ReLUs pass it through.\n\nFor b, multiply −4 by h = 4 to get −16. For a, multiply −4 by b = 1 and then by 2 to get −8. The second weight now has the larger magnitude.",
  recall: {
    question:
      "Why save hidden activations during a forward pass when training a neural network?",
    explanation:
      "Backpropagation uses them to compute local slopes and weight gradients as it works backward from the loss.",
  },
  sources: [
    {
      title: "3Blue1Brown — Backpropagation calculus",
      url: "https://www.3blue1brown.com/lessons/backpropagation-calculus",
      note: "Trace how the last weight affects cost through the final activation.",
    },
    {
      title: "Christopher Olah — Calculus on computational graphs",
      url: "https://colah.github.io/posts/2015-08-Backprop/",
      note: "Follow the reverse pass where two gradient contributions meet.",
    },
  ],
};
