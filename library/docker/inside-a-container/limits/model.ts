export const PERIOD = 100; // ms, Docker's default scheduling period
export const WORK = 200; // ms of CPU time the request needs

export type Slice = { start: number; run: number; wait: number };

// Assumes the request starts with a fresh period, its work splits evenly
// across threads and the host has a free CPU for every thread.
export function schedule(limit: number, threads: number, work = WORK) {
  const quota = limit * PERIOD;
  const slices: Slice[] = [];
  let left = work;
  let finish = 0;
  for (let start = 0; left > 0; start += PERIOD) {
    const used = Math.min(left, quota, threads * PERIOD);
    const run = used / threads;
    left -= used;
    finish = start + run;
    slices.push({ start, run, wait: left > 0 ? PERIOD - run : 0 });
  }
  return { quota, slices, finish };
}

export const MEMORY_LIMIT = 256; // MB
export const CACHE = 96; // MB of file cache when there is room

// The kernel can drop clean file cache. It cannot drop the app's own data
// without swap, so passing the limit invokes the OOM killer.
export function memory(app: number) {
  const killed = app > MEMORY_LIMIT;
  const cache = killed ? 0 : Math.min(CACHE, MEMORY_LIMIT - app);
  return { killed, cache, reclaiming: !killed && cache < CACHE };
}
