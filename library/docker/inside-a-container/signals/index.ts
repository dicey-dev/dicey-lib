import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "signals",
  title: "Why stopping takes ten seconds",
  minutes: 10,
  Body,
  takeaway:
    "Docker sends its stop signal to PID 1. Make your server PID 1 or forward the signal, and handle it in the server.",
  dive: {
    title: "What runs without the Docker daemon",
    minutes: 5,
    Body: Deeper,
  },
  practice:
    "A worker runs as PID 1 and has no SIGTERM handler. Adding init: true cuts its stop time from ten seconds to almost nothing. Jobs still get lost halfway through. Why? What would you change?",
  solution:
    "With init, the worker is no longer PID 1. The forwarded SIGTERM takes its default action and ends the worker at once.\n\nThe stop is faster, but nothing told the worker to finish. Add a SIGTERM handler that stops taking jobs, completes the current one and exits.\n\nIf a job can run longer than ten seconds, raise stop_grace_period too.",
  recall: {
    question:
      "Why can a container ignore SIGTERM for ten seconds and then die to SIGKILL?",
    explanation:
      "The kernel drops SIGTERM when PID 1 has no handler for it, while SIGKILL sent from the host can’t be caught or ignored.",
  },
  sources: [
    {
      title: "Linux man-pages — pid_namespaces(7)",
      url: "https://man7.org/linux/man-pages/man7/pid_namespaces.7.html",
      note: "Read the section on the namespace init process and its signal rules.",
    },
    {
      title: "Docker Compose — Frequently asked questions",
      url: "https://docs.docker.com/compose/support-and-feedback/faq/",
      note: "Open the answer about services that take ten seconds to stop.",
    },
    {
      title: "Docker — Dockerfile reference",
      url: "https://docs.docker.com/reference/dockerfile/",
      note: "Compare the exec and shell forms of ENTRYPOINT and their process lists.",
    },
    {
      title: "Tini — A tiny init for containers",
      url: "https://github.com/krallin/tini",
      note: "See what an init process forwards and why it collects finished children.",
    },
    {
      title: "containerd — Runtime v2",
      url: "https://github.com/containerd/containerd/blob/main/docs/runtime-v2.md",
      note: "Follow the architecture section from containerd through the shim to runc.",
    },
    {
      title: "Docker — Live restore",
      url: "https://docs.docker.com/engine/daemon/live-restore/",
      note: "Check which daemon upgrades and setting changes it covers.",
    },
  ],
};
