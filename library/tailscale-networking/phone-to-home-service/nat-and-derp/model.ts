export type PhoneNat = "easy" | "hard" | "blocked";
export type HomeNat = "easy" | "hard";
export type HandshakeStep = 1 | 2 | 3 | 4;
export type PathKind = "direct" | "derp";

export interface TraversalResult {
  path: PathKind;
  latencyMs: number;
  phoneRule: string;
  homeRule: string;
  headline: string;
  detail: string;
  derpReadsPlaintext: false;
}

// Models typical home "easy" NATs with endpoint-independent mapping and
// address-level (permissive) reply filtering. Routers with strict
// port-dependent filtering may require multi-port probing or stay on DERP.
export function canTraverseDirectly(
  phoneNat: PhoneNat,
  homeNat: HomeNat,
): boolean {
  if (phoneNat === "blocked") return false;
  return phoneNat === "easy" || homeNat === "easy";
}

export function evaluateStep(
  phoneNat: PhoneNat,
  homeNat: HomeNat,
  step: HandshakeStep,
): TraversalResult {
  const direct = canTraverseDirectly(phoneNat, homeNat);

  if (step === 1) {
    return {
      path: "derp",
      latencyMs: 52,
      phoneRule:
        phoneNat === "blocked"
          ? "UDP blocked · TLS 443 open"
          : "Outbound STUN → 198.51.100.77:61004",
      homeRule: "Outbound STUN → 198.51.100.24:41641",
      headline: "Step 1 · Discover public ports and stay reachable via DERP",
      detail:
        phoneNat === "blocked"
          ? "The phone firewall drops UDP, so STUN times out. Both devices still hold an encrypted TLS connection to their home DERP relay on port 443."
          : "Both devices ask STUN servers what public IP and UDP port their routers assigned, while keeping an encrypted TLS connection open to DERP so traffic works right away.",
      derpReadsPlaintext: false,
    };
  }

  if (step === 2) {
    return {
      path: "derp",
      latencyMs: 52,
      phoneRule:
        phoneNat === "blocked"
          ? "Disco via DERP · no UDP socket"
          : "Disco via DERP · queued UDP probe",
      homeRule: "Disco via DERP · queued UDP probe",
      headline: "Step 2 · Coordinate timing through encrypted disco messages",
      detail:
        "Before sending direct probes, the phone and home server exchange short encrypted discovery messages through DERP so both routers open outbound states at the same moment.",
      derpReadsPlaintext: false,
    };
  }

  if (step === 3) {
    if (phoneNat === "blocked") {
      return {
        path: "derp",
        latencyMs: 58,
        phoneRule: "Firewall drops outbound UDP probe",
        homeRule: "Outbound UDP probe gets no reply",
        headline: "Step 3 · Direct UDP probes are blocked by the firewall",
        detail:
          "Because the phone network blocks outbound UDP, no direct UDP state forms on the phone firewall. Encrypted traffic stays seamlessly on DERP over port 443.",
        derpReadsPlaintext: false,
      };
    }
    if (direct) {
      return {
        path: "direct",
        latencyMs: phoneNat === "easy" && homeNat === "easy" ? 18 : 24,
        phoneRule:
          phoneNat === "easy"
            ? "ALLOW reply from 198.51.100.24:41641"
            : "ALLOW reply from 198.51.100.24:41641 (new port)",
        homeRule:
          homeNat === "easy"
            ? "ALLOW reply from 198.51.100.77"
            : "ALLOW reply from 198.51.100.77:61004",
        headline: "Step 3 · Simultaneous outbound UDP punches both firewalls",
        detail:
          phoneNat === "easy" && homeNat === "easy"
            ? "Each router records an outbound UDP session and treats the peer’s incoming packet as an expected reply. Both firewalls let the packet through."
            : "Here the easy router keeps one steady public port and accepts replies from the peer’s IP even on a new source port, so the hard NAT’s outbound packet completes the punch. Stricter port-dependent filters need extra port probing or stay on DERP.",
        derpReadsPlaintext: false,
      };
    }
    return {
      path: "derp",
      latencyMs: 54,
      phoneRule: "Port changed for new peer · packet missed",
      homeRule: "Port changed for new peer · packet missed",
      headline: "Step 3 · Both hard NATs remap ports and drop each other’s probes",
      detail:
        "Each hard NAT assigns a fresh random public port for a new destination, so neither peer’s STUN port matches what arrives. Both firewalls drop the unmatched probes.",
      derpReadsPlaintext: false,
    };
  }

  if (direct) {
    const latency = phoneNat === "easy" && homeNat === "easy" ? 18 : 24;
    return {
      path: "direct",
      latencyMs: latency,
      phoneRule: "Direct WireGuard UDP · active",
      homeRule: "Direct WireGuard UDP · active",
      headline: `Step 4 · Direct peer-to-peer WireGuard (~${latency} ms)`,
      detail:
        "Traffic upgrades off DERP onto the direct UDP tunnel. DERP drops out of the data path, latency falls, and zero ports were forwarded on your home router.",
      derpReadsPlaintext: false,
    };
  }

  const latency = phoneNat === "blocked" ? 58 : 54;
  return {
    path: "derp",
    latencyMs: latency,
    phoneRule:
      phoneNat === "blocked"
        ? "Relayed over TLS 443 · WireGuard ciphertext"
        : "Relayed via DERP · retrying direct later",
    homeRule: "Relayed via DERP · WireGuard ciphertext",
    headline: `Step 4 · Encrypted DERP relay fallback (~${latency} ms)`,
    detail:
      "DERP forwards already-encrypted WireGuard packets between the two peers. Latency is higher than direct UDP, yet the relay never holds your private keys and cannot read your data.",
    derpReadsPlaintext: false,
  };
}
