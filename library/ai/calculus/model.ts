export const loss = (w: number) => (w - 4) ** 2;
export const derivative = (w: number) => 2 * (w - 4);

export function bowl(a: number, b: number) {
  const da = derivative(a);
  const db = 4 * (b - 2);
  return {
    loss: loss(a) + 2 * (b - 2) ** 2,
    da,
    db,
    nextA: a - 0.25 * da,
    nextB: b - 0.25 * db,
  };
}

export function trip(w: number, km: number) {
  const minutes = w * km;
  const miss = minutes - 8;
  const perMinute = 2 * miss;
  return {
    minutes,
    miss,
    loss: miss ** 2,
    perMinute,
    perWeight: perMinute * km,
  };
}
