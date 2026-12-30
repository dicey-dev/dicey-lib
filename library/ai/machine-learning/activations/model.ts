export const relu = (x: number) => Math.max(0, x);

export function delay(km: number, threshold: number, active: boolean) {
  const input = km - threshold;
  const hidden = active ? relu(input) : input;
  return { input, hidden, minutes: 2 * hidden + 4 };
}
