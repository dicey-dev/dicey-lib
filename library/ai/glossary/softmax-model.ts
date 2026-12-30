export function computeSoftmax(scores: number[], temp: number) {
  const safeT = Math.max(temp, 0.05);
  const scaled = scores.map((s) => s / safeT);
  const maxScaled = Math.max(...scaled);
  const rawWeights = scaled.map((v) => Math.exp(v));
  const stableWeights = scaled.map((v) => Math.exp(v - maxScaled));
  const stableSum = stableWeights.reduce((a, b) => a + b, 0);
  const probs = stableWeights.map((w) => w / stableSum);
  const rawSum = rawWeights.reduce((a, b) => a + b, 0);
  return { rawWeights, rawSum, probs };
}
