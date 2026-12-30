export type DestinationId = "tailnet" | "public";
export type TraceHop = 1 | 2 | 3 | 4 | 5;

export interface PacketLayer {
  label: string;
  detail: string;
  tone: "inner" | "tunnel" | "outer";
}

export interface RouteEntry {
  prefix: string;
  iface: string;
  role: string;
  matched: boolean;
}

export interface TraceSnapshot {
  destination: DestinationId;
  hop: TraceHop;
  hostname: string;
  resolvedIp: string;
  dnsResolver: string;
  dnsLeftPhone: boolean;
  usesTailscale: boolean;
  routes: RouteEntry[];
  layers: PacketLayer[];
  headline: string;
  detail: string;
}

export function tracePacket(
  destination: DestinationId,
  hop: TraceHop,
): TraceSnapshot {
  const isTailnet = destination === "tailnet";
  const hostname = isTailnet ? "homebox.otter-pike.ts.net" : "example.org";
  const resolvedIp = isTailnet ? "100.64.0.4" : "93.184.216.34";
  const dnsResolver = isTailnet
    ? "100.100.100.100 (local MagicDNS)"
    : "Carrier DNS (public resolver)";

  const routes: RouteEntry[] = [
    {
      prefix: "100.64.0.0/10",
      iface: "tailscale0",
      role: "Tailnet peers",
      matched: isTailnet,
    },
    {
      prefix: "0.0.0.0/0",
      iface: "rmnet0 (5G)",
      role: "Default internet",
      matched: !isTailnet,
    },
  ];

  const baseInner: PacketLayer = {
    label: "Inner request",
    detail: isTailnet
      ? "GET /photos · 100.64.0.12 → 100.64.0.4"
      : "GET / · 198.51.100.77 → 93.184.216.34",
    tone: "inner",
  };

  if (hop === 1) {
    return {
      destination,
      hop,
      hostname,
      resolvedIp,
      dnsResolver,
      dnsLeftPhone: !isTailnet,
      usesTailscale: isTailnet,
      routes,
      layers: [
        {
          label: "DNS query",
          detail: `${hostname} → ${resolvedIp} via ${dnsResolver}`,
          tone: isTailnet ? "tunnel" : "outer",
        },
      ],
      headline: isTailnet
        ? "Hop 1 · MagicDNS answers right inside the phone"
        : "Hop 1 · Regular DNS resolves a public IP",
      detail: isTailnet
        ? "Your phone sends the lookup to 100.100.100.100, a virtual resolver handled by Tailscale on the phone itself. It reads 100.64.0.4 straight from the local netmap with zero internet round trips."
        : "Because example.org is not a tailnet name, MagicDNS forwards or lets the phone’s normal DNS resolver return the public address 93.184.216.34.",
    };
  }

  if (hop === 2) {
    return {
      destination,
      hop,
      hostname,
      resolvedIp,
      dnsResolver,
      dnsLeftPhone: !isTailnet,
      usesTailscale: isTailnet,
      routes,
      layers: [baseInner],
      headline: isTailnet
        ? "Hop 2 · Longest-prefix match sends 100.64.0.4 to tailscale0"
        : "Hop 2 · Public IP skips Tailscale and takes the default route",
      detail: isTailnet
        ? "The phone’s OS checks its routing table. 100.64.0.4 matches the specific 100.64.0.0/10 rule, so the kernel hands the packet to the virtual tailscale0 interface."
        : "93.184.216.34 does not fall inside 100.64.0.0/10, so the kernel picks the default 0.0.0.0/0 route straight onto cellular 5G. Your ordinary browsing never enters the tailnet.",
    };
  }

  if (hop === 3) {
    return {
      destination,
      hop,
      hostname,
      resolvedIp,
      dnsResolver,
      dnsLeftPhone: !isTailnet,
      usesTailscale: isTailnet,
      routes,
      layers: isTailnet
        ? [
            {
              label: "Outer UDP header",
              detail: "198.51.100.77:61004 → 198.51.100.24:41641",
              tone: "outer",
            },
            {
              label: "WireGuard encryption",
              detail: "Locked for wg-home-4c8e · signed by wg-phone-9f2a",
              tone: "tunnel",
            },
            baseInner,
          ]
        : [
            {
              label: "Public TCP/TLS packet",
              detail: "198.51.100.77 → 93.184.216.34:443",
              tone: "outer",
            },
          ],
      headline: isTailnet
        ? "Hop 3 · Cryptokey lookup encrypts and wraps the packet"
        : "Hop 3 · Cellular interface sends a normal internet packet",
      detail: isTailnet
        ? "Tailscale looks up 100.64.0.4 in WireGuard’s cryptokey table, encrypts the inner packet for wg-home-4c8e, and wraps it inside an outer UDP packet addressed to the home router."
        : "No WireGuard wrapper is added. The phone transmits a standard HTTPS packet directly across the carrier network.",
    };
  }

  if (hop === 4) {
    return {
      destination,
      hop,
      hostname,
      resolvedIp,
      dnsResolver,
      dnsLeftPhone: !isTailnet,
      usesTailscale: isTailnet,
      routes,
      layers: isTailnet
        ? [
            {
              label: "Visible on the wire",
              detail: "Outer UDP 198.51.100.77 → 198.51.100.24 · ciphertext",
              tone: "outer",
            },
            {
              label: "Hidden inside WireGuard",
              detail: "Inner IPs, HTTP headers, and payload unreadable to ISPs",
              tone: "tunnel",
            },
          ]
        : [
            {
              label: "Visible on the wire",
              detail: "Public TCP 198.51.100.77 → 93.184.216.34 · TLS ciphertext",
              tone: "outer",
            },
          ],
      headline: isTailnet
        ? "Hop 4 · Encrypted UDP crosses 5G and enters the home router"
        : "Hop 4 · Packet crosses carrier routers to the public web server",
      detail: isTailnet
        ? "Carriers and internet routers forward only the outer UDP packet. Your home router recognizes the punched UDP flow and passes it to the Linux server."
        : "Standard internet routing delivers the TCP packet to the public website without touching your home network.",
    };
  }

  return {
    destination,
    hop,
    hostname,
    resolvedIp,
    dnsResolver,
    dnsLeftPhone: !isTailnet,
    usesTailscale: isTailnet,
    routes,
    layers: isTailnet
      ? [
          {
            label: "Verified sender",
            detail: "wg-phone-9f2a matches allowed IP 100.64.0.12",
            tone: "tunnel",
          },
          {
            label: "Delivered to local app",
            detail: "GET /photos arrives cleanly on homebox socket",
            tone: "inner",
          },
        ]
      : [
          {
            label: "Delivered to public server",
            detail: "example.org web server answers over normal internet",
            tone: "outer",
          },
        ],
    headline: isTailnet
      ? "Hop 5 · Homebox decrypts, verifies identity, and delivers locally"
      : "Hop 5 · Public web server replies over the regular internet",
    detail: isTailnet
      ? "The home server’s tailscale0 interface decrypts the packet, confirms the WireGuard key owns 100.64.0.12, and hands the clean inner request to the local service."
      : "The public website replies straight back to the phone over 5G. Split routing kept everyday browsing fast and off your home connection.",
  };
}
