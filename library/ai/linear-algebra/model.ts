export type Vector = [number, number];
export type Matrix = [Vector, Vector];

export function combine(a: number, u: Vector, b: number, v: Vector): Vector {
  return [a * u[0] + b * v[0], a * u[1] + b * v[1]];
}

export const dot = (u: Vector, v: Vector) => u[0] * v[0] + u[1] * v[1];
export const transform = (rows: Matrix, input: Vector): Vector => [
  dot(rows[0], input),
  dot(rows[1], input),
];

export function alignment(angle: number, length: number) {
  const radians = ((45 + angle) * Math.PI) / 180;
  const query: Vector = [1, 1];
  const key: Vector = [length * Math.cos(radians), length * Math.sin(radians)];
  const score = dot(query, key);
  return { query, key, score, cosine: score / (Math.SQRT2 * length) };
}
