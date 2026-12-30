export const files = [
  { path: "/bin/sh", layer: "Base", size: 1 },
  { path: "/app/server", layer: "App", size: 40 },
  { path: "/app/archive.tar", layer: "App", size: 300 },
] as const;
export type Path = (typeof files)[number]["path"];

// The writable layer holds full copies of edited files and markers for
// deleted ones. The image layers never change.
export type Writable = Partial<Record<Path, "copy" | "whiteout">>;

export const imageSize = files.reduce((total, f) => total + f.size, 0);
export const writableSize = (writable: Writable) =>
  files.reduce(
    (total, f) => total + (writable[f.path] === "copy" ? f.size : 0),
    0,
  );
export const visible = (writable: Writable) =>
  files.filter((f) => writable[f.path] !== "whiteout");
