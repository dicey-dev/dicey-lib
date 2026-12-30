// Each view is either private to the app or shared with the host.
export const kinds = ["pid", "files", "network", "hostname"] as const;
export type Kind = (typeof kinds)[number];
export type Views = Record<Kind, boolean>; // true means private

export const HOST_PID = 4312;
const hostProcesses = [
  "1 systemd",
  "812 sshd",
  "1190 postgres",
  `${HOST_PID} web`,
];

export function look(views: Views) {
  return {
    ownPid: views.pid ? 1 : HOST_PID,
    // ps reads /proc. A shared mount namespace still holds the host's /proc,
    // so ps lists host processes there even when the app's own PID is 1.
    ps: views.pid && views.files ? ["1 web"] : hostProcesses,
    files: views.files ? "/app /bin /etc" : "/boot /etc /home /srv",
    ports: views.network ? ["80 web"] : ["22 sshd", "80 web", "5432 postgres"],
    hostname: views.hostname ? "web" : "homeserver",
  };
}

export const all = (isPrivate: boolean): Views => ({
  pid: isPrivate,
  files: isPrivate,
  network: isPrivate,
  hostname: isPrivate,
});
