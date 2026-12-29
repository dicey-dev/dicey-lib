import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "training",
  title: "How a model learns from mistakes",
  minutes: 10,
  Body,
  takeaway:
    "Gradient descent adjusts weights to reduce training loss. Held-out examples test how well the model handles new cases.",
  dive: {
    title: "Calculating a gradient by hand",
    minutes: 6,
    Body: Deeper,
  },
  practice:
    "A bakery predicts 4 loaves sold per sunny hour. On days with 2, 4 and 6 sunny hours, it sold 10, 18 and 32 loaves. Find the mean squared error. Which way should the weight move?",
  solution:
    "Predictions are 8, 16 and 24 loaves.\nErrors are −2, −2 and −8.\nMean squared error is (4 + 4 + 64) ÷ 3 = 24.\n\nRaise the weight. Every prediction is low, so a small increase reduces all three errors.",
  recall: {
    question:
      "A bakery predicts sales by multiplying sunny hours by a weight. Why test it on a sunless day held out of training?",
    explanation:
      "Held-out days test the learned rule on new data. With zero sunny hours, any weight predicts zero sales. Even one sale reveals a limit of that rule.",
  },
  sources: [
    {
      title: "Google Machine Learning Crash Course — Linear regression loss",
      url: "https://developers.google.com/machine-learning/crash-course/linear-regression/loss",
      note: "Compare how different losses treat large errors.",
    },
    {
      title: "Google Machine Learning Crash Course — Gradient descent",
      url: "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
      note: "Try different learning rates on a loss curve.",
    },
    {
      title: "3Blue1Brown — Gradient descent, how neural networks learn",
      url: "https://www.3blue1brown.com/lessons/gradient-descent",
      note: "Watch many weights change together.",
    },
  ],
};
