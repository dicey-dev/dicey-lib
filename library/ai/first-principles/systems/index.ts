import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "systems",
  title: "What lives inside an AI assistant",
  minutes: 7,
  Body,
  takeaway:
    "Search finds the route, a predictor estimates the travel time and a language model puts it into words.",
  dive: {
    title: "Shortest paths and edge costs",
    minutes: 5,
    Body: Deeper,
  },
  practice:
    "A clinic kiosk follows a protocol tree, predicts waits from past visits and writes summaries. Queues grow longer and nurses want shorter summaries. Which parts need updating?",
  solution:
    "The medical protocol tree is a rule engine. Its checks stay the same.\n\nThe wait predictor learns from visits. Check its estimates against recent queues and retrain if needed.\n\nGive the language model a shorter summary format.",
  recall: {
    question:
      "Why might an assistant give a clear, confident answer with the wrong delivery time?",
    explanation:
      "A language model can faithfully repeat a bad estimate. Check the route and the predicted time before changing the wording.",
  },
  sources: [
    {
      title: "IBM Think — Artificial intelligence",
      url: "https://www.ibm.com/think/topics/artificial-intelligence",
      note: "See how machine learning and deep learning fit into AI.",
    },
    {
      title: "3Blue1Brown — But what is a GPT",
      url: "https://www.3blue1brown.com/lessons/gpt/",
      note: "See how a neural network generates text.",
    },
  ],
};
