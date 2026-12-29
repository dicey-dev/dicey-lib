export type Choice = { token: string; probability: number };

export const START = "The";
export const END = ".";

const afterStem = { ed: 0.8, s: 0.2 };
const afterSuffix = { " the": 0.7, " a": 0.3 };
const afterNoun = { ".": 0.75, " again": 0.25 };

/** An invented model. The latest token alone picks the row of odds. */
export const table: Record<string, Record<string, number>> = {
  The: { " robot": 0.5, " baker": 0.3, " otter": 0.2 },
  " robot": { " un": 0.5, " re": 0.3, " clean": 0.2 },
  " baker": { " re": 0.5, " un": 0.3, " clean": 0.2 },
  " otter": { " clean": 0.6, " un": 0.25, " re": 0.15 },
  " un": { lock: 0.6, pack: 0.4 },
  " re": { paint: 0.55, open: 0.45 },
  " clean": afterStem,
  lock: afterStem,
  pack: afterStem,
  paint: afterStem,
  open: afterStem,
  ed: afterSuffix,
  s: afterSuffix,
  " the": { " door": 0.45, " box": 0.35, " moon": 0.2 },
  " a": { " box": 0.5, " door": 0.3, " map": 0.2 },
  " door": afterNoun,
  " box": afterNoun,
  " moon": afterNoun,
  " map": afterNoun,
  " again": { ".": 1 },
};

/** Low temperature favours the leader. High temperature evens the odds. */
export function choices(token: string, temperature = 1): Choice[] {
  const scaled = Object.entries(table[token] ?? {}).map(
    ([next, p]) => [next, p ** (1 / temperature)] as const,
  );
  const total = scaled.reduce((sum, [, p]) => sum + p, 0);
  return scaled.map(([next, p]) => ({ token: next, probability: p / total }));
}

/** Walks along the probabilities until it reaches the draw, from 0 up to 1. */
export function sample(options: Choice[], draw: number) {
  let edge = 0;
  for (const option of options) {
    edge += option.probability;
    if (draw < edge) return option.token;
  }
  return options[options.length - 1].token;
}

export function write(temperature: number, random: () => number) {
  const tokens = [START];
  while (tokens[tokens.length - 1] !== END)
    tokens.push(
      sample(choices(tokens[tokens.length - 1], temperature), random()),
    );
  return tokens;
}
