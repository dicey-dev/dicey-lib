import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "vectors",
  title: "How a token becomes an arrow",
  minutes: 6,
  Body,
  takeaway:
    "Scale each vector, then add matching coordinates to find where the combined arrow ends.",
  practice:
    "A model blends 75% of (4, 0) with 25% of (0, 8). Where does the arrow end? Which clue contributes more along its own axis?",
  solution:
    "Scaling gives (3, 0) and (0, 2). Their sum is (3, 2).\n\nThe first clue contributes 3 units along its axis and the second contributes 2. The starting lengths matter too.",
  recall: {
    question: "How does multiplying a nonzero vector by −0.5 change its arrow?",
    explanation:
      "Each coordinate changes sign and halves in magnitude, so the arrow reverses and becomes half as long.",
  },
  sources: [
    {
      title: "3Blue1Brown — Vectors",
      url: "https://www.3blue1brown.com/lessons/vectors",
      note: "Follow the two coordinate moves that place an arrow on the plane.",
    },
    {
      title: "3Blue1Brown — Linear combinations and span",
      url: "https://www.3blue1brown.com/lessons/span",
      note: "Watch the tip move as the two scale factors change.",
    },
  ],
};
