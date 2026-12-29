import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "tokens",
  title: "One token at a time",
  minutes: 10,
  Body,
  takeaway:
    "Each token you generate becomes part of the input for the next prediction.",
  dive: {
    title: "Counting token pairs in Python",
    minutes: 6,
    Body: Deeper,
  },
  practice:
    "Treat each word as one token. In “Stir the butter into the batter gently”, what follows “batter” during training? If the model generates “soup” in place of “batter”, what does it see next?",
  solution:
    "The training target is “gently”.\n\nDuring generation the input becomes “Stir the butter into the soup”. A continuation like “and simmer” may now be more likely.",
  recall: {
    question:
      "How can a model learn from plain text, and why can a single odd choice change the rest of a reply?",
    explanation:
      "Each token in the training text supplies a target for the text before it. When writing, the model predicts from its own output, so an odd choice can steer later picks.",
  },
  sources: [
    {
      title: "3Blue1Brown — But what is a GPT",
      url: "https://www.3blue1brown.com/lessons/gpt/",
      note: "Follow tokens from embeddings to next-token probabilities.",
    },
    {
      title: "Jay Alammar — The Illustrated GPT-2",
      url: "https://jalammar.github.io/illustrated-gpt2/",
      note: "Trace a generated token back into the input.",
    },
  ],
};
