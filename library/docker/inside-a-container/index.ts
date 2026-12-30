import type { Module } from "@/lib/catalog";
import { lesson as namespaces } from "./namespaces";
import { lesson as limits } from "./limits";
import { lesson as layers } from "./layers";
import { lesson as mounts } from "./mounts";
import { lesson as signals } from "./signals";

export const insideAContainer: Module = {
  slug: "inside-a-container",
  title: "What a container is made of",
  goal: "Explain what Linux does when you start, limit, change and stop a container. Use that to diagnose slow services, missing files and stops that hang.",
  lessons: [namespaces, limits, layers, mounts, signals],
};
