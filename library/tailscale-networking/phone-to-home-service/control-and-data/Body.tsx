import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Your phone leaves home Wi-Fi and jumps onto cellular 5G halfway through
        loading a photo from your Linux home server. Your carrier hands the
        phone a brand-new internet IP, yet the connection keeps working.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        When the phone switches from Home Wi-Fi to Cellular 5G, which address
        changes and does the photo travel through Tailscale’s coordination
        server? Try both planes below.
      </p>

      <section
        className="ai-lab"
        aria-label="Control plane and data plane explorer"
      >
        <Experiment />
      </section>

      <h2>What lives inside a tailnet address</h2>
      <p>
        It is easy to picture Tailscale as one central server that relays every
        packet. Tailscale splits that job into two separate layers so devices
        find each other quickly and then speak over encrypted tunnels.
      </p>
      <ul>
        <li>
          <strong>Node identity.</strong> Each device generates a WireGuard
          keypair locally. Its private key never leaves the device, and its
          public key proves who it is.
        </li>
        <li>
          <strong>Stable inner IP.</strong> The coordination server assigns each
          device a permanent <code>100.x</code> address from the shared address
          block. Your apps talk to <code>100.64.0.4</code> even when the phone
          roams across networks.
        </li>
        <li>
          <strong>Changing outer endpoints.</strong> Whenever the phone joins a
          new Wi-Fi or cell tower, it discovers its current outer IP and UDP
          port and sends that small update to the coordination server.
        </li>
      </ul>

      <h2>Why the coordination server sees zero photo bytes</h2>
      <ol>
        <li>
          <strong>Control plane syncs the map.</strong> The coordination server
          distributes a network map, or <strong>netmap</strong>, listing each
          authorized peer’s public key, <code>100.x</code> IP, and candidate
          outer endpoints.
        </li>
        <li>
          <strong>Data plane wraps every packet.</strong> Your phone encrypts
          the inner <code>100.64.0.12</code> packet with WireGuard and places it
          inside an outer UDP packet aimed at the home server’s outer endpoint.
        </li>
        <li>
          <strong>Roaming updates only the outer wrapper.</strong> Switching to
          5G swaps the outer IP and UDP port while the inner tunnel addresses
          stay identical.
        </li>
      </ol>
    </>
  );
}
