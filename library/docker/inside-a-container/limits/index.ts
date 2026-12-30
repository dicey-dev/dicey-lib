import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "limits",
  title: "What happens at the limit",
  minutes: 10,
  Body,
  takeaway:
    "CPU time refills, so a process at its CPU limit waits. Memory doesn’t refill, so a process over its memory limit can be killed.",
  dive: { title: "Finding a hidden CPU limit", minutes: 5, Body: Deeper },
  practice:
    "A report needs 300 ms of CPU work on one thread. Its container may use 0.75 of a CPU and starts with a fresh budget. How long will the report take? What happens if it then needs 400 MB with a 256 MB limit and no swap?",
  solution:
    "The budget is 75 ms per 100 ms period. The work needs 300 ÷ 75 = 4 periods.\nThree full periods take 300 ms and the last run takes 75 ms, for a total of 375 ms.\n\nThe kernel drops file cache first. The app’s 400 MB still doesn’t fit, so the out-of-memory killer ends it.",
  recall: {
    question:
      "Why does a container slow down at its CPU limit but risk being killed at its memory limit?",
    explanation:
      "CPU budget returns every period, so processes can wait for it, while occupied memory stays occupied until something frees it.",
  },
  sources: [
    {
      title: "Linux kernel — CFS bandwidth control",
      url: "https://docs.kernel.org/scheduler/sched-bwc.html",
      note: "Read the opening section on quota and period, then try the examples near the end.",
    },
    {
      title: "Linux kernel — Control group v2",
      url: "https://docs.kernel.org/admin-guide/cgroup-v2.html",
      note: "Look up cpu.max, cpu.stat, memory.max and memory.events.",
    },
    {
      title: "Docker — Resource constraints",
      url: "https://docs.docker.com/engine/containers/resource_constraints/",
      note: "Match the --cpus and --memory options to the kernel settings they control.",
    },
  ],
};
