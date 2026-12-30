import type { TermDefinition } from "@/lib/catalog";

const lesson = (path: string) => `inside-a-container/${path}`;

export const dockerGlossary: TermDefinition[] = [
  {
    slug: "namespace",
    term: "Namespace",
    summary:
      "A private view of one part of the system, such as its processes or network. Processes in the same namespace share that view.",
    lesson: lesson("namespaces"),
  },
  {
    slug: "pid",
    term: "PID",
    summary:
      "A process ID, the number Linux uses to refer to a running program. One process can have a different PID in each PID namespace that sees it.",
    lesson: lesson("namespaces"),
  },
  {
    slug: "proc",
    term: "/proc",
    summary:
      "A filesystem the kernel fills with live details about running processes. Tools such as ps read it like ordinary files.",
    lesson: lesson("namespaces"),
  },
  {
    slug: "user-namespace",
    term: "User namespace",
    summary:
      "A mapping between user IDs inside a container and user IDs on the host. By default, Docker leaves the numbers the same on both sides.",
    lesson: lesson("namespaces/deeper"),
  },
  {
    slug: "cgroup",
    term: "Control group",
    summary:
      "A group of processes whose CPU, memory and other use the kernel counts and limits together. Often shortened to cgroup.",
    lesson: lesson("limits"),
  },
  {
    slug: "throttling",
    term: "Throttling",
    summary:
      "Pausing a group of processes after it spends its CPU budget. It can run again when the next period starts.",
    lesson: lesson("limits"),
  },
  {
    slug: "oom-killer",
    term: "Out-of-memory killer",
    summary:
      "The part of the kernel that ends a process when memory runs out and nothing else can be freed.",
    lesson: lesson("limits"),
  },
  {
    slug: "swap",
    term: "Swap",
    summary:
      "Disk space where the kernel can move memory that isn’t being used. Reading it back is much slower than reading memory.",
  },
  {
    slug: "overlay-filesystem",
    term: "Overlay filesystem",
    summary:
      "A Linux filesystem that stacks directories and shows them as one tree. Reads can come from any layer and writes go to the top one.",
    lesson: lesson("layers"),
  },
  {
    slug: "copy-up",
    term: "Copy-up",
    summary:
      "Copying a whole file from a read-only layer to the writable one before its first change.",
    lesson: lesson("layers"),
  },
  {
    slug: "whiteout",
    term: "Whiteout",
    summary:
      "A marker in an upper layer that hides a file in a lower layer. The hidden file still takes up space.",
    lesson: lesson("layers"),
  },
  {
    slug: "build-secret",
    term: "Build secret",
    summary:
      "A credential mounted for one build step. Docker keeps the mounted file out of the image layers.",
    lesson: lesson("layers"),
  },
  {
    slug: "bind-mount",
    term: "Bind mount",
    summary:
      "A host file or folder attached at a path in the container. Both sides use the same files.",
    lesson: lesson("mounts"),
  },
  {
    slug: "named-volume",
    term: "Named volume",
    summary:
      "Storage that Docker creates and manages outside any container. It stays when you replace the container.",
    lesson: lesson("mounts"),
  },
  {
    slug: "inode",
    term: "Inode",
    summary:
      "The record that identifies a file on a filesystem. A filename is an entry in a folder that points to it.",
    lesson: lesson("mounts/deeper"),
  },
  {
    slug: "sigterm",
    term: "SIGTERM",
    summary:
      "A signal that asks a process to stop. The process can catch it and finish its work first.",
    lesson: lesson("signals"),
  },
  {
    slug: "sigkill",
    term: "SIGKILL",
    summary:
      "A signal that ends a process at once. The process can’t catch it, so it gets no chance to clean up.",
    lesson: lesson("signals"),
  },
  {
    slug: "shim",
    term: "Shim",
    summary:
      "A small process that looks after a running container for containerd. It lets the container keep running while containerd restarts.",
    lesson: lesson("signals/deeper"),
  },
  {
    slug: "runc",
    term: "runc",
    summary:
      "The command-line tool that creates a container’s namespaces and cgroup, starts its process and exits.",
    lesson: lesson("signals/deeper"),
  },
];
