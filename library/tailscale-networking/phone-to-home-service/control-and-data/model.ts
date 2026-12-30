export type NetworkId = "home-wifi" | "cafe-wifi" | "cellular";
export type PlaneId = "control" | "data";

export interface NetworkProfile {
  id: NetworkId;
  label: string;
  outerEndpoint: string;
  serverTarget: string;
  routeNote: string;
}

export const PHONE_IDENTITY = {
  name: "phone.otter-pike.ts.net",
  tailnetIp: "100.64.0.12",
  publicKey: "wg-phone-9f2a",
} as const;

export const SERVER_IDENTITY = {
  name: "homebox.otter-pike.ts.net",
  tailnetIp: "100.64.0.4",
  publicKey: "wg-home-4c8e",
} as const;

export const NETWORKS: Record<NetworkId, NetworkProfile> = {
  "home-wifi": {
    id: "home-wifi",
    label: "Home Wi-Fi",
    outerEndpoint: "192.168.1.42 · UDP 41641",
    serverTarget: "192.168.1.10 · UDP 41641",
    routeNote:
      "Both devices share your local router, so the outer WireGuard packets stay on your home LAN.",
  },
  "cafe-wifi": {
    id: "cafe-wifi",
    label: "Cafe Wi-Fi",
    outerEndpoint: "203.0.113.19 · UDP 52410",
    serverTarget: "198.51.100.24 · UDP 41641",
    routeNote:
      "The phone gets a new outer public IP and port from the cafe router, and updates the coordination server with that fresh endpoint.",
  },
  cellular: {
    id: "cellular",
    label: "Cellular 5G",
    outerEndpoint: "198.51.100.77 · UDP 61004",
    serverTarget: "198.51.100.24 · UDP 41641",
    routeNote:
      "Your carrier assigns a brand-new outer endpoint, while the phone keeps 100.64.0.12 and its WireGuard key unchanged.",
  },
};

export interface PlaneSnapshot {
  network: NetworkProfile;
  plane: PlaneId;
  coordinationTraffic: string;
  peerTraffic: string;
  innerUnchanged: boolean;
  summary: string;
}

export function describePlane(
  networkId: NetworkId,
  plane: PlaneId,
): PlaneSnapshot {
  const network = NETWORKS[networkId];
  if (plane === "control") {
    return {
      network,
      plane,
      coordinationTraffic: `Syncs netmap · ${PHONE_IDENTITY.publicKey} now reachable at ${network.outerEndpoint}`,
      peerTraffic: "Idle during metadata sync",
      innerUnchanged: true,
      summary: `Control plane active on ${network.label}. The coordination server shares public keys, stable 100.x addresses, and fresh outer endpoints, without touching your photo bytes.`,
    };
  }
  return {
    network,
    plane,
    coordinationTraffic: "0 photo bytes touch the coordination server",
    peerTraffic: `Encrypted WireGuard UDP · ${network.outerEndpoint} → ${network.serverTarget}`,
    innerUnchanged: true,
    summary: `Data plane active on ${network.label}. Encrypted photo bytes travel between phone and home server with the same inner 100.64.0.12 → 100.64.0.4 addresses.`,
  };
}
