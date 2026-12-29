// One trainable logit for the 8 pm answer. The 6 pm logit is fixed at zero.
// The gradient of the cross-entropy loss for an 8 pm label is p(8 pm) - 1.
export const initialWeight = -1.4;
export const probability = (weight: number) => 1 / (1 + Math.exp(-weight));
export const train = (weight: number) =>
  weight + 1.2 * (1 - probability(weight));

export function answer(weight: number, corrected: boolean, retrieved: boolean) {
  const source = corrected
    ? "Chat correction"
    : retrieved
      ? "Saved note"
      : "Learned preference";
  const time =
    corrected || retrieved || probability(weight) >= 0.5 ? "8 pm" : "6 pm";
  return { source, time };
}
