import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "matrices",
  title: "One row for each new coordinate",
  minutes: 7,
  Body,
  takeaway:
    "Each matrix row reads the input with a dot product and writes one output coordinate.",
  practice:
    "A matrix has rows (1, 1) and (1, −1). Apply it to (2, 1) and (1, 2). Which row can tell these inputs apart?",
  solution:
    "The first row adds the coordinates and gives 3 both times.\n\nThe second subtracts them, giving 1 and −1. The outputs (3, 1) and (3, −1) keep the distinction.",
  recall: {
    question:
      "How many outputs does a matrix with three rows and five columns produce from a five-coordinate vector?",
    explanation:
      "Each of the three rows takes one dot product with the five inputs, producing three numbers.",
  },
  sources: [
    {
      title: "3Blue1Brown — Linear transformations and matrices",
      url: "https://www.3blue1brown.com/lessons/linear-transformations",
      note: "Track where the two unit arrows land when the grid moves.",
    },
    {
      title: "Dive into Deep Learning — Linear algebra",
      url: "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
      note: "Find matrix-vector products and read the result one row at a time.",
    },
  ],
};
