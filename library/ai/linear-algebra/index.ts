import type { Module } from "@/lib/catalog";
import { lesson as vectors } from "./vectors";
import { lesson as dotProducts } from "./dot-products";
import { lesson as matrices } from "./matrices";

export const linearAlgebra: Module = {
  slug: "linear-algebra",
  title: "Linear algebra for AI",
  goal: "Turn tokens into arrows, score a match and use a matrix to change what a model sees.",
  lessons: [vectors, dotProducts, matrices],
};
