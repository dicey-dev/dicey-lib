export type Source = "none" | "bind" | "volume";
export type Owner = "root" | "1000";
export type State = {
  source: Source;
  owner: Owner; // owner of the host folder
  layer: string[]; // written to the container's own layer
  host: string[];
  volume: string[] | null; // null until Docker creates it
};

const SEED = "seed.db";
const NOTE = "note.txt";
export const start: State = {
  source: "none",
  owner: "root",
  layer: [],
  host: [],
  volume: null,
};

export function seen(s: State) {
  if (s.source === "bind") return s.host;
  if (s.source === "volume") return s.volume ?? [];
  return [SEED, ...s.layer];
}

// Changing a mount needs a new container, so the writable layer starts empty.
// Docker copies the image's files into a volume that is still empty.
export function recreate(s: State, source = s.source): State {
  const volume = source === "volume" && !s.volume?.length ? [SEED] : s.volume;
  return { ...s, source, layer: [], volume };
}

// The app runs as UID 1000. It owns /data in the image and in the volume.
export const canWrite = (s: State) => s.source !== "bind" || s.owner === "1000";

export function write(s: State): State {
  if (!canWrite(s) || seen(s).includes(NOTE)) return s;
  if (s.source === "bind") return { ...s, host: [...s.host, NOTE] };
  if (s.source === "volume")
    return { ...s, volume: [...(s.volume ?? []), NOTE] };
  return { ...s, layer: [...s.layer, NOTE] };
}
