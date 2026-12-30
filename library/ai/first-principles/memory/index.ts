import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "memory",
  title: "What changes when you correct an AI",
  minutes: 8,
  Body,
  takeaway:
    "A correction changes the prompt. Retrieval brings saved facts into a new prompt. Training changes the model’s weights.",
  dive: {
    title: "Evaluating a retrieval assistant",
    minutes: 5,
    Body: Deeper,
  },
  practice:
    "A bookshop assistant gives yesterday’s hours, invents a fourth book in a trilogy and underestimates Saturday sales. Which fixes can you make at inference time? Which might need training?",
  solution:
    "Update the hours notice and check that each chat retrieves it.\n\nLook up the series in the catalogue before naming titles. Both lookups happen at inference time.\n\nIf demand has shifted, retrain the predictor on recent sales. Test it on held-out Saturdays.",
  recall: {
    question:
      "How can a fresh chat know the new closing time if the model’s weights stayed fixed?",
    explanation:
      "The app can retrieve a saved notice and add it to the new prompt. The model uses that evidence during inference.",
  },
  sources: [
    {
      title: "Brown and colleagues — Language Models are Few-Shot Learners",
      url: "https://arxiv.org/abs/2005.14165",
      note: "See how adding examples to a prompt affects accuracy in Figure 1.2.",
    },
    {
      title:
        "Lewis and colleagues — Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Follow a retrieved passage into the generator in Figure 1.",
    },
  ],
};
