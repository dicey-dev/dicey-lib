export type ExposureMode = "host" | "serve" | "per-service";
export type CallerRole = "owner" | "guest";

export interface ExposureSnapshot {
  mode: ExposureMode;
  caller: CallerRole;
  title: string;
  photosUrl: string;
  notesUrl: string;
  httpsStatus: string;
  hasAutoHttps: boolean;
  appBindAddress: string;
  tailnetNodes: string[];
  guestBoundary: string;
  guestReachesHost: boolean;
  summary: string;
}

export function evaluateExposure(
  mode: ExposureMode,
  caller: CallerRole,
): ExposureSnapshot {
  if (mode === "host") {
    return {
      mode,
      caller,
      title: "Host Tailscale (direct ports)",
      photosUrl: "http://homebox.otter-pike.ts.net:8080",
      notesUrl: "http://homebox.otter-pike.ts.net:9000",
      httpsStatus: "Plain HTTP · browser shows Not Secure",
      hasAutoHttps: false,
      appBindAddress: "0.0.0.0 or 100.64.0.4 (ports 8080 and 9000)",
      tailnetNodes: ["homebox (100.64.0.4)"],
      guestBoundary:
        "Shared host identity · must lock down individual TCP ports on homebox",
      guestReachesHost: true,
      summary:
        caller === "owner"
          ? "Zero extra Tailscale setup and works for any TCP or UDP app, though you type port numbers and browsers warn on plain HTTP."
          : "Sharing Photos means opening port 8080 on the shared homebox machine identity, so host-level rules and port hygiene must keep Notes and SSH out of reach.",
    };
  }

  if (mode === "serve") {
    return {
      mode,
      caller,
      title: "Tailscale Serve (host HTTPS proxy)",
      photosUrl: "https://homebox.otter-pike.ts.net",
      notesUrl: "https://homebox.otter-pike.ts.net:8443",
      httpsStatus: "Automatic trusted HTTPS padlock for homebox",
      hasAutoHttps: true,
      appBindAddress: "127.0.0.1 only (loopback — hidden from home LAN)",
      tailnetNodes: ["homebox (100.64.0.4)"],
      guestBoundary:
        "Shared host identity · Serve adds Tailscale-User-Login headers, while both apps share homebox",
      guestReachesHost: true,
      summary:
        caller === "owner"
          ? "Tailscale Serve terminates HTTPS automatically on homebox and forwards to loopback ports 8080 and 9000. Second apps still need a separate port or URL path on the same hostname."
          : "The guest gets trusted HTTPS and Serve passes their Tailscale identity header to Photos, though both apps still live behind the single homebox identity and IP.",
    };
  }

  return {
    mode,
    caller,
    title: "Per-service Tailscale identity",
    photosUrl: "https://photos.otter-pike.ts.net",
    notesUrl: "https://notes.otter-pike.ts.net",
    httpsStatus: "Automatic trusted HTTPS padlock per service on port 443",
    hasAutoHttps: true,
    appBindAddress: "Dedicated virtual tailnet node per app (no host ports)",
    tailnetNodes: [
      "photos (100.64.0.21 · tag:photos)",
      "notes (100.64.0.22 · tag:notes)",
    ],
    guestBoundary:
      "Clean node boundary · guest grant allows tag:photos only, with zero access to tag:notes or homebox",
    guestReachesHost: false,
    summary:
      caller === "owner"
        ? "Each app gets its own WireGuard key, 100.x IP, clean root URL on port 443, and TLS certificate. Moving Photos to a new server later never breaks your bookmark."
        : "A guest granted access to tag:photos reaches https://photos.otter-pike.ts.net cleanly while tag:notes and the underlying homebox host stay completely unreachable.",
  };
}
