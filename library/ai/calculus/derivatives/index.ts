import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "derivatives",
  title: "Which way is downhill?",
  minutes: 6,
  Body,
  takeaway:
    "A derivative gives the local rate of change that a smaller and smaller step approaches.",
  practice:
    "For loss L = (w − 4)², start at w = 5. What is the slope? Compare the predicted and actual loss changes for a move to 4.9.",
  solution:
    "The slope is 2 × (5 − 4) = 2. Multiply by the step of −0.1 to predict a loss change of −0.2.\n\nLoss goes from 1 to 0.81, a change of −0.19. The curve flattens as you move left, so the initial slope slightly overstates the drop.",
  recall: {
    question:
      "Why can the derivative of a loss at one weight give a poor estimate for a large step?",
    explanation:
      "The derivative measures local sensitivity, and the slope can change along a large step.",
  },
  sources: [
    {
      title: "3Blue1Brown — The paradox of the derivative",
      url: "https://www.3blue1brown.com/lessons/derivatives",
      note: "Follow the two points on the distance graph as the time interval shrinks.",
    },
    {
      title: "Dive into Deep Learning — Calculus",
      url: "https://d2l.ai/chapter_preliminaries/calculus.html",
      note: "Compare the tangent to the quadratic curve near the point of contact.",
    },
  ],
};
