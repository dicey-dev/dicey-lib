export type Trip = { km: number; minutes: number };

export const trainingTrips: Trip[] = [
  { km: 1, minutes: 5 },
  { km: 2, minutes: 7 },
  { km: 3, minutes: 13 },
  { km: 4, minutes: 16 },
  { km: 5, minutes: 19 },
];
export const heldOutTrip: Trip = { km: 6, minutes: 23 };
export const START_WEIGHT = 1.5;
export const LEARNING_RATE = 0.02;

export const predict = (weight: number, km: number) => weight * km;

export const meanSquaredError = (weight: number, trips = trainingTrips) =>
  trips.reduce((sum, t) => sum + (predict(weight, t.km) - t.minutes) ** 2, 0) /
  trips.length;

/** Slope of the mean squared error with respect to the weight. */
export const gradient = (weight: number, trips = trainingTrips) =>
  trips.reduce(
    (sum, t) => sum + 2 * (predict(weight, t.km) - t.minutes) * t.km,
    0,
  ) / trips.length;

export function train(weight: number, steps = 1) {
  for (let i = 0; i < steps; i++) weight -= LEARNING_RATE * gradient(weight);
  return weight;
}
