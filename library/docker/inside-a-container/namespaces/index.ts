import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "namespaces",
  title: "One process, two views",
  minutes: 10,
  Body,
  takeaway:
    "A container is an ordinary process. Namespaces decide which processes, files and network it can see.",
  dive: {
    title: "Which views do two processes share?",
    minutes: 5,
    Body: Deeper,
  },
  practice:
    "A monitoring container lists only itself when it runs ps. You want it to report every process on the server and keep its own files. Which view should it share? What extra power might that give it?",
  solution:
    "Share the PID namespace. In Compose that is pid: host. The files stay private because the mount namespace is separate.\n\nThe container can now see every process and details such as its command line. With enough privileges, it could stop them too. Share this view only with tools you trust.",
  recall: {
    question:
      "How can one process be PID 1 inside a container and PID 4312 on the host?",
    explanation:
      "The container’s PID namespace numbers its processes from 1, while the host’s parent namespace gives the same process its own number.",
  },
  sources: [
    {
      title: "Linux man-pages — namespaces(7)",
      url: "https://man7.org/linux/man-pages/man7/namespaces.7.html",
      note: "Use the table of namespace types to see what each one isolates.",
    },
    {
      title: "Linux man-pages — pid_namespaces(7)",
      url: "https://man7.org/linux/man-pages/man7/pid_namespaces.7.html",
      note: "Read how a process becomes visible in each parent namespace, then find the section on /proc.",
    },
    {
      title: "Michael Kerrisk — Namespaces in operation, part 1",
      url: "https://lwn.net/Articles/531114/",
      note: "Follow the short tour of each namespace and the system calls that create or join one.",
    },
    {
      title: "Julia Evans — What even is a container",
      url: "https://jvns.ca/blog/2016/10/10/what-even-is-a-container/",
      note: "Try the unshare example to see a new PID namespace from a shell.",
    },
  ],
};
