export type ChallengeKind = "http-01" | "dns-01";
export type CertStep = 1 | 2 | 3 | 4;

export interface ChallengeSnapshot {
  kind: ChallengeKind;
  step: CertStep;
  inboundPortNeeded: boolean;
  privateKeyLeavesServer: false;
  succeeded: boolean;
  blocked: boolean;
  headline: string;
  detail: string;
  recordText: string;
}

export function evaluateChallenge(
  kind: ChallengeKind,
  step: CertStep,
): ChallengeSnapshot {
  if (step === 1) {
    return {
      kind,
      step,
      inboundPortNeeded: kind === "http-01",
      privateKeyLeavesServer: false,
      succeeded: false,
      blocked: false,
      headline: "Step 1 · Homebox generates its TLS private key locally",
      detail:
        "Before talking to Let’s Encrypt, tailscaled on your Linux box creates a fresh TLS keypair. The private key stays on your server and is never sent to Tailscale or Let’s Encrypt.",
      recordText: "Local keypair ready · private key stays on homebox",
    };
  }

  if (step === 2) {
    return {
      kind,
      step,
      inboundPortNeeded: kind === "http-01",
      privateKeyLeavesServer: false,
      succeeded: false,
      blocked: false,
      headline:
        kind === "http-01"
          ? "Step 2 · Let’s Encrypt asks to fetch a file over port 80"
          : "Step 2 · Tailscale publishes a temporary DNS TXT proof",
      detail:
        kind === "http-01"
          ? "With HTTP-01, Let’s Encrypt gives homebox a token and expects to download it over public HTTP on port 80."
          : "With DNS-01, tailscaled asks Tailscale’s DNS authority to place the one-time token in a public TXT record under _acme-challenge.homebox.otter-pike.ts.net.",
      recordText:
        kind === "http-01"
          ? "GET http://homebox.otter-pike.ts.net:80/.well-known/acme-challenge/..."
          : "TXT _acme-challenge.homebox.otter-pike.ts.net = \"k9x...\"",
    };
  }

  if (step === 3) {
    if (kind === "http-01") {
      return {
        kind,
        step,
        inboundPortNeeded: true,
        privateKeyLeavesServer: false,
        succeeded: false,
        blocked: true,
        headline: "Step 3 · Verification fails at the closed home router",
        detail:
          "Let’s Encrypt tries to connect from the public internet. Your 100.64.0.4 IP is not publicly routable and your home router blocks inbound port 80, so the check fails.",
        recordText: "Connection blocked · no public route to 100.64.0.4:80",
      };
    }
    return {
      kind,
      step,
      inboundPortNeeded: false,
      privateKeyLeavesServer: false,
      succeeded: false,
      blocked: false,
      headline: "Step 3 · Let’s Encrypt reads the public TXT record cleanly",
      detail:
        "Let’s Encrypt queries public DNS and sees the exact challenge token under ts.net. Zero inbound packets ever touch your home router or server.",
      recordText: "DNS-01 verified · 0 inbound connections to home router",
    };
  }

  if (kind === "http-01") {
    return {
      kind,
      step,
      inboundPortNeeded: true,
      privateKeyLeavesServer: false,
      succeeded: false,
      blocked: true,
      headline: "Step 4 · No certificate issued — browser shows Not Secure",
      detail:
        "Without a signed certificate, your phone browser warns against insecure HTTP or a self-signed cert, blocking features like passkeys and installable web apps.",
      recordText: "Issuance failed · port 80 cannot reach a private tailnet node",
    };
  }

  return {
    kind,
    step,
    inboundPortNeeded: false,
    privateKeyLeavesServer: false,
    succeeded: true,
    blocked: false,
    headline: "Step 4 · Trusted certificate delivered — padlock works privately",
    detail:
      "Let’s Encrypt signs the certificate for homebox.otter-pike.ts.net and records it in public Certificate Transparency logs. Your phone browser trusts the padlock while the app stays private inside your tailnet.",
    recordText:
      "Valid TLS cert for homebox.otter-pike.ts.net · private to your tailnet",
  };
}
