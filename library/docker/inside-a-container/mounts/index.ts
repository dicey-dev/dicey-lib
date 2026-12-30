import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "mounts",
  title: "What a mount covers up",
  minutes: 10,
  Body,
  takeaway:
    "A mount covers whatever the image had at that path. Files in the mount outlive the container.",
  dive: { title: "Why an edited config stays old", minutes: 4, Body: Deeper },
  practice:
    "The image has default.conf and plugins.conf in /etc/app. Your Compose file mounts ./config there, and that folder holds only default.conf. The app can’t find its plugins. What happened? Give two ways to fix it.",
  solution:
    "The mount covers all of /etc/app, so plugins.conf is out of view even though the image still has it.\n\nYou could add plugins.conf to ./config. You could also mount only the file you want to change, with ./config/default.conf:/etc/app/default.conf. The rest of the folder then comes from the image.",
  recall: {
    question:
      "Why can a file from the image disappear when you mount a folder, even though nobody deleted it?",
    explanation:
      "The mount attaches another directory over that path, so the image’s file is still stored but out of view.",
  },
  sources: [
    {
      title: "Docker — Volumes",
      url: "https://docs.docker.com/engine/storage/volumes/",
      note: "Compare mounting over existing data with populating a volume from a container.",
    },
    {
      title: "Docker — Bind mounts",
      url: "https://docs.docker.com/engine/storage/bind-mounts/",
      note: "Try the example that mounts a folder over existing files.",
    },
    {
      title: "Linux man-pages — mount_namespaces(7)",
      url: "https://man7.org/linux/man-pages/man7/mount_namespaces.7.html",
      note: "See how each mount namespace keeps its own list of mounts.",
    },
    {
      title: "Docker — User namespace remapping",
      url: "https://docs.docker.com/engine/security/userns-remap/",
      note: "Follow the subordinate ID example to see container users mapped to different host numbers.",
    },
  ],
};
