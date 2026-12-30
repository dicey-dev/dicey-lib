import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";

export const lesson: Lesson = {
  slug: "activations",
  title: "How a neuron puts a bend in a line",
  minutes: 7,
  Body,
  takeaway:
    "Stacking affine layers still gives one affine map, while a nonlinear activation lets the slope change with the input.",
  practice:
    "A hidden neuron computes h = max(0, x − 3). The output is 5 + 2 × h. Find the outputs at x = 2 and x = 5. Which changes if you remove ReLU?",
  solution:
    "At 2 the hidden value is 0, giving 5. At 5 the hidden value is 2, giving 9.\n\nWithout ReLU the first hidden value is −1 and the output drops to 3. The positive hidden value passes through either way, so 9 stays the same.",
  recall: {
    question:
      "Why can a stack of linear layers with biases fail to fit a curve that changes slope?",
    explanation:
      "The matrices and offsets combine into one affine map with a constant slope, so a bend requires a nonlinear operation.",
  },
  sources: [
    {
      title: "3Blue1Brown — What is a neural network?",
      url: "https://www.3blue1brown.com/lessons/neural-networks",
      note: "Follow one neuron as it combines incoming weights and a bias before activation.",
    },
    {
      title: "TensorFlow Playground",
      url: "https://playground.tensorflow.org/",
      note: "Choose the circle dataset and compare Linear with ReLU using the same hidden layers.",
    },
  ],
};
