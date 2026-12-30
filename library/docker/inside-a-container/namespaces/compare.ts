const web = {
  Processes: "2710",
  Files: "2708",
  Network: "2713",
  Users: "1837",
};
export type View = keyof typeof web;

// Docker keeps every container in the host's user namespace by default.
export const processes = {
  exec: { label: "docker exec shell", ids: web },
  database: {
    label: "Database container",
    ids: { Processes: "2781", Files: "2779", Network: "2784", Users: "1837" },
  },
  helper: {
    label: "Network helper",
    ids: { Processes: "2852", Files: "2850", Network: "2713", Users: "1837" },
  },
  host: {
    label: "Host shell",
    ids: { Processes: "1836", Files: "1841", Network: "1840", Users: "1837" },
  },
} satisfies Record<string, { label: string; ids: Record<View, string> }>;
export type Name = keyof typeof processes;

export function compare(name: Name) {
  return (Object.keys(web) as View[]).map((view) => {
    const other = processes[name].ids[view];
    return { view, web: web[view], other, same: other === web[view] };
  });
}
