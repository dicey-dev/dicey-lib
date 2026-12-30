import type { Subject } from "@/lib/catalog";
import { Roadmap } from "./Roadmap";
import { aiGlossary } from "./glossary";
import { linearAlgebra } from "./linear-algebra";
import { calculus } from "./calculus";
import { machineLearning } from "./machine-learning";
import { firstPrinciples } from "./first-principles";

export const ai: Subject = {
  slug: "ai",
  title: "Artificial intelligence",
  summary: "How do AI assistants learn, write and use what you tell them?",
  cover: "/art/ai.svg",
  Roadmap,
  glossary: aiGlossary,
  modules: [linearAlgebra, calculus, machineLearning, firstPrinciples],
};
