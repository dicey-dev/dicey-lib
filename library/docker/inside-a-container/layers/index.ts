import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "layers",
  title: "Where deleted files go",
  minutes: 10,
  Body,
  takeaway:
    "Image layers never change. An edit adds a copy on top, and a delete adds a marker that hides the original.",
  dive: { title: "Why a typo reinstalls everything", minutes: 5, Body: Deeper },
  practice:
    "A Dockerfile copies deploy.key into the image, uses it to download private code, then deletes it in the next step. Someone else can pull the image. Can they recover the key? How would you change the build?",
  solution:
    "Yes. The COPY step’s layer still holds the key. The later step only adds a marker that hides it.\n\nPass the key as a build secret with RUN --mount=type=secret, so it’s available during that step and never enters a layer. Replace the exposed key too, because copies of the old image may still exist.",
  recall: {
    question:
      "Why does deleting a file in a later build step leave the image just as large?",
    explanation:
      "The earlier layer still stores the file, and the later layer only adds a whiteout that hides it.",
  },
  sources: [
    {
      title: "Linux kernel — Overlay filesystem",
      url: "https://docs.kernel.org/filesystems/overlayfs.html",
      note: "Read the sections on upper and lower layers, whiteouts and copy-up.",
    },
    {
      title: "Docker — Storage drivers",
      url: "https://docs.docker.com/engine/storage/drivers/",
      note: "Use the layer diagrams to see how several containers share one image.",
    },
    {
      title: "Open Container Initiative — Image layer specification",
      url: "https://github.com/opencontainers/image-spec/blob/main/layer.md",
      note: "Find the whiteout example to see how a deletion is stored in a layer.",
    },
    {
      title: "Docker — Build secrets",
      url: "https://docs.docker.com/build/building/secrets/",
      note: "Follow the secret mount example for a credential needed during one step.",
    },
    {
      title: "Docker — Build cache invalidation",
      url: "https://docs.docker.com/build/cache/invalidation/",
      note: "Check which instructions compare files and which compare only the command.",
    },
  ],
};
