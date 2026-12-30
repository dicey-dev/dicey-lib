export type Startup = "script" | "exec" | "init";
export const GRACE = 10; // seconds Docker waits before SIGKILL

export const processes: Record<Startup, string[]> = {
  script: ["entrypoint.sh", "server"],
  exec: ["server"],
  init: ["docker-init", "server"],
};

export type Outcome = {
  seconds: number;
  exit: number;
  clean: boolean;
  events: [string, string][];
};

// The kernel drops a signal sent to PID 1 unless PID 1 installed a handler.
// SIGKILL from outside the namespace is the exception.
export function stop(startup: Startup, handler: boolean): Outcome {
  const killed = (first: string): Outcome => ({
    seconds: GRACE,
    exit: 137,
    clean: false,
    events: [
      ["0 s", first],
      ["10 s", "Docker sends SIGKILL. The kernel ends every process inside."],
    ],
  });
  if (startup === "script")
    return killed(
      "SIGTERM reaches the script. It has no handler, so nothing happens. The server hears nothing.",
    );
  if (startup === "exec" && !handler)
    return killed(
      "SIGTERM reaches the server. As PID 1 with no handler, it carries on.",
    );
  const first: [string, string] = [
    "0 s",
    startup === "init"
      ? "SIGTERM reaches docker-init, which forwards it to the server."
      : "SIGTERM reaches the server.",
  ];
  return handler
    ? {
        seconds: 1,
        exit: 0,
        clean: true,
        events: [first, ["1 s", "The server finishes its request and exits."]],
      }
    : {
        seconds: 0,
        exit: 143,
        clean: false,
        events: [
          first,
          [
            "0 s",
            "The server is PID 2, so the default action applies and ends it at once.",
          ],
        ],
      };
}
