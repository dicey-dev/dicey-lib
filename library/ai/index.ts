import type { Subject } from "@/lib/catalog";
import { Roadmap } from "./Roadmap";
import { firstPrinciples } from "./first-principles";

export const ai: Subject = {
  slug: "ai",
  title: "Artificial intelligence",
  summary: "How do AI assistants learn, write and use what you tell them?",
  cover: "/art/ai.svg",
  Roadmap,
  modules: [firstPrinciples],
};
