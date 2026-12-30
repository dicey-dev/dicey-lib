import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "gradients",
  title: "A downhill direction for many weights",
  minutes: 7,
  Body,
  takeaway:
    "The gradient collects one partial derivative per weight, and a small step against it lowers loss when the gradient is nonzero.",
  practice:
    "Two weights start at (5, 1) with gradient (2, −4). Use a learning rate of 0.25. Where do you land, and why does the second weight move farther?",
  solution:
    "Multiply the gradient by 0.25 to get (0.5, −1).\nSubtract it from (5, 1) to reach (4.5, 2).\n\nThe second slope has twice the magnitude, so the same learning rate produces twice the movement.",
  recall: {
    question:
      "How do you measure the partial derivative of loss with respect to one weight in a network?",
    explanation:
      "Hold the other weights fixed and find the local rate of change of loss as that weight varies.",
  },
  sources: [
    {
      title: "Dive into Deep Learning — Calculus",
      url: "https://d2l.ai/chapter_preliminaries/calculus.html",
      note: "Find the partial derivatives section and see how the gradient stacks the separate slopes.",
    },
  ],
};
