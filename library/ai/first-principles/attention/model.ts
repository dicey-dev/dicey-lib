export const prefix = ["We", "reached", "the", "bank", "to"];
export const endings = {
  river: ["fish", "quietly"],
  money: ["borrow", "money"],
} as const;
export type Ending = keyof typeof endings;
export const BANK = prefix.indexOf("bank");

export const sentence = (ending: Ending): string[] => [
  ...prefix,
  ...endings[ending],
];

// Invented query-key match scores. Any pair not listed scores 0.
const match: Record<string, Record<string, number>> = {
  We: { We: 1 },
  reached: { We: 1.2, reached: 1, bank: 1.5 },
  the: { reached: 0.8, the: 1, bank: 1.8 },
  // Later cues would match strongly here. The mask removes them.
  bank: {
    reached: 0.8,
    the: 0.6,
    bank: 1.6,
    fish: 2.2,
    borrow: 2.4,
    money: 2.5,
  },
  to: { reached: 0.6, bank: 1, to: 1 },
  fish: { bank: 2, fish: 1.8 },
  quietly: { bank: 1.4, fish: 2, quietly: 1 },
  borrow: { bank: 2, borrow: 1.8 },
  money: { bank: 1.8, borrow: 1.6, money: 1.6 },
};

export const scores = (tokens: string[], focus: number) =>
  tokens.map((token) => match[tokens[focus]]?.[token] ?? 0);

/** Softmax over the focus and earlier positions. Later positions get null. */
export function attention(tokens: string[], focus: number): (number | null)[] {
  const exp = scores(tokens, focus).map((s, i) =>
    i <= focus ? Math.exp(s) : 0,
  );
  const total = exp.reduce((sum, e) => sum + e, 0);
  return exp.map((e, i) => (i <= focus ? e / total : null));
}

// Invented values as [river clue, money clue].
const values: Record<string, [number, number]> = {
  bank: [0.5, 0.5],
  fish: [1, 0],
  borrow: [0, 1],
  money: [0, 1],
};

/** The attention-weighted blend of clues, or null when no clue is visible. */
export function riverShare(tokens: string[], focus: number) {
  let river = 0;
  let money = 0;
  attention(tokens, focus).forEach((weight, i) => {
    const [r, m] = values[tokens[i]] ?? [0, 0];
    river += (weight ?? 0) * r;
    money += (weight ?? 0) * m;
  });
  return river + money ? river / (river + money) : null;
}
