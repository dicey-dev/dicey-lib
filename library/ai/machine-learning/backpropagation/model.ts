import { relu } from "../activations/model";

export type Weights = { a: number; b: number };
export const start = { a: 1, b: 2 };

// A 2 km ride, two hidden units and a fixed two-minute pickup.
export function forward({ a, b }: Weights) {
  const h = relu(2 * a);
  const k = relu(b * h);
  const minutes = k + 2;
  return { h, k, minutes, loss: (minutes - 8) ** 2 };
}

export function backward(weights: Weights) {
  const { h, k, minutes } = forward(weights);
  const dMinutes = 2 * (minutes - 8);
  const dKInput = k > 0 ? dMinutes : 0;
  const dh = dKInput * weights.b;
  return { dMinutes, dh, da: h > 0 ? dh * 2 : 0, db: dKInput * h };
}

export function update(weights: Weights) {
  const { da, db } = backward(weights);
  return { a: weights.a - 0.025 * da, b: weights.b - 0.025 * db };
}
