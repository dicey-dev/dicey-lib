import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "dot-products",
  title: "How attention scores a match",
  minutes: 6,
  Body,
  takeaway:
    "A dot product rewards alignment and depends on both lengths, while cosine similarity measures direction alone.",
  practice:
    "For query (2, 1), compare keys (1, −2) and (0, 3). Which scores higher? What happens if you double the first key?",
  solution:
    "The first score is 2 × 1 + 1 × (−2) = 0. The second is 2 × 0 + 1 × 3 = 3, so the second key wins.\n\nDoubling the first key doubles its score to 0. The arrows still meet at a right angle.",
  recall: {
    question:
      "Why can two keys pointing in the same direction get different dot products with the same query?",
    explanation:
      "The dot product scales with key length whenever the key has a nonzero projection along the query.",
  },
  sources: [
    {
      title: "3Blue1Brown — Dot products and duality",
      url: "https://www.3blue1brown.com/lessons/dot-products",
      note: "Watch the projection cross the origin as the angle passes 90 degrees.",
    },
  ],
};
