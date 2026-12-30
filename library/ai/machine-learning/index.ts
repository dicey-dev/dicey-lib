import type { Module } from "@/lib/catalog";
import { lesson as generalization } from "./generalization";
import { lesson as activations } from "./activations";
import { lesson as backpropagation } from "./backpropagation";

export const machineLearning: Module = {
  slug: "machine-learning",
  title: "Machine learning and deep learning",
  goal: "Choose a model for new rides, build a nonlinear neuron and send a correction through two hidden layers.",
  lessons: [generalization, activations, backpropagation],
};
