// Different rides at the same five distances, from 1 to 5 km.
export const training = [6, 5, 14, 13, 22];
export const validation = [4, 9, 11, 16, 20];
export const testRides = [5, 7, 13, 15, 21];

const mean = (values: number[]) =>
  values.reduce((a, b) => a + b, 0) / values.length;
const average = mean(training);
const distances = training.map((_, i) => i + 1);
const centre = mean(distances);
const slope =
  distances.reduce((s, x, i) => s + (x - centre) * (training[i] - average), 0) /
  distances.reduce((s, x) => s + (x - centre) ** 2, 0);

export const fits = {
  Constant: distances.map(() => average),
  Line: distances.map((x) => average + slope * (x - centre)),
  "Join the dots": training,
};

export const mse = (predictions: number[], actual: number[]) =>
  mean(actual.map((t, i) => (predictions[i] - t) ** 2));
