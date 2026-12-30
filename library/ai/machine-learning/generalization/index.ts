import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "generalization",
  title: "Which model earns the next ride?",
  minutes: 7,
  Body,
  takeaway:
    "Fit on training examples, choose with validation examples and reserve untouched test examples for the final estimate.",
  practice:
    "Two models have training and validation losses of (1, 9) and (3, 4). Lower is better. Which would you test, and what would go wrong if you tried dozens more based on the test score?",
  solution:
    "Choose the second model. Its validation loss is 4 instead of 9, despite its larger training loss.\n\nIf the test score guides dozens of choices, the winner may simply suit those particular examples. Use fresh data for a final estimate.",
  recall: {
    question:
      "Why keep a test set separate if a model never updates its weights on validation examples?",
    explanation:
      "Model selection already uses validation results, so a separate test set gives a fresh check after the choice.",
  },
  sources: [
    {
      title: "MLU-Explain — Bias and variance",
      url: "https://mlu-explain.github.io/bias-variance/",
      note: "Compare the fitted curves as you change model complexity.",
    },
    {
      title: "Google Machine Learning Crash Course — Overfitting",
      url: "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting",
      note: "Find the loss curves and locate where training and validation begin to diverge.",
    },
  ],
};
