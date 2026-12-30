import type { Subject } from "@/lib/catalog";
import { Roadmap } from "./Roadmap";
import { dockerGlossary } from "./glossary";
import { insideAContainer } from "./inside-a-container";

export const docker: Subject = {
  slug: "docker",
  title: "Docker & Compose",
  summary: "What does Linux actually do when you start a container?",
  cover: "/art/docker.svg",
  Roadmap,
  glossary: dockerGlossary,
  modules: [insideAContainer],
};
