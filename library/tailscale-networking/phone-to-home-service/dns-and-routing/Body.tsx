import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        You type <code>homebox.otter-pike.ts.net</code> into your phone browser
        while sitting on 5G. Your phone still loads public websites normally,
        yet this request smoothly enters an encrypted tunnel to your Linux box.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Does looking up <code>homebox.otter-pike.ts.net</code> send a DNS query
        across the internet, and does your public browsing to{" "}
        <code>example.org</code> enter the Tailscale tunnel? Step through all
        five hops for both destinations.
      </p>

      <section
        className="ai-lab"
        aria-label="MagicDNS and packet routing tracer"
      >
        <Experiment />
      </section>

      <h2>How one packet finds the tunnel</h2>
      <ol>
        <li>
          <strong>MagicDNS runs locally on 100.100.100.100.</strong> Your phone
          already holds the synced netmap in memory, so Tailscale answers{" "}
          <code>*.ts.net</code> lookups right on the device with zero external
          DNS round trips.
        </li>
        <li>
          <strong>Longest-prefix routing splits traffic.</strong> The operating
          system matches <code>100.64.0.4</code> against the narrow{" "}
          <code>100.64.0.0/10</code> route on <code>tailscale0</code>. Public
          addresses like <code>93.184.216.34</code> miss that rule and leave
          through the normal <code>0.0.0.0/0</code> internet interface.
        </li>
        <li>
          <strong>Encapsulation nests one packet inside another.</strong>{" "}
          <code>tailscale0</code> encrypts the inner packet with the home
          server’s WireGuard key and places it inside an outer UDP packet aimed
          at the server’s active endpoint.
        </li>
        <li>
          <strong>Unwrapping checks the sender’s key.</strong> When the outer
          UDP packet lands on your Linux server, WireGuard decrypts it, confirms
          the signing key is allowed to claim <code>100.64.0.12</code>, and
          delivers the inner request to the waiting app.
        </li>
      </ol>

      <h2>Why split routing matters on mobile</h2>
      <p>
        Traditional VPNs often capture <code>0.0.0.0/0</code> and drag every
        video stream through your home upload line. Tailscale routes only
        tailnet destinations into <code>tailscale0</code> unless you explicitly
        turn on an exit node, keeping everyday browsing direct and fast.
      </p>
    </>
  );
}
