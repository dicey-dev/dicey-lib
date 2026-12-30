export type Change = "nothing" | "source" | "dependencies";
export type Order = "source-first" | "manifest-first";
type Step = { command: string; seconds: number; reads: Change[] };

const orders: Record<Order, Step[]> = {
  "source-first": [
    { command: "COPY . .", seconds: 1, reads: ["source", "dependencies"] },
    { command: "RUN pnpm install", seconds: 60, reads: [] },
    { command: "RUN pnpm build", seconds: 15, reads: [] },
  ],
  "manifest-first": [
    {
      command: "COPY package.json pnpm-lock.yaml ./",
      seconds: 1,
      reads: ["dependencies"],
    },
    { command: "RUN pnpm install", seconds: 60, reads: [] },
    { command: "COPY . .", seconds: 1, reads: ["source", "dependencies"] },
    { command: "RUN pnpm build", seconds: 15, reads: [] },
  ],
};

// The first changed step misses the cache. Every later step reruns.
export function build(order: Order, change: Change) {
  const steps = orders[order];
  const miss = steps.findIndex((step) => step.reads.includes(change));
  const result = steps.map((step, i) => ({
    ...step,
    cached: miss === -1 || i < miss,
  }));
  return {
    steps: result,
    seconds: result.reduce((t, s) => t + (s.cached ? 0 : s.seconds), 0),
  };
}
