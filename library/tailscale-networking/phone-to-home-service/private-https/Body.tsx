import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        WireGuard already encrypts every packet between your phone and your
        Linux box, yet opening <code>http://100.64.0.4</code> still triggers a
        browser warning and blocks passkeys or secure cookies. A trusted padlock
        requires a certificate from a public authority like Let’s Encrypt.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Your home router blocks every inbound connection from the internet. Can
        Let’s Encrypt verify your server with HTTP-01, or how does Tailscale
        prove domain ownership without opening port 80? Test both flows below.
      </p>

      <section
        className="ai-lab"
        aria-label="HTTP-01 versus DNS-01 certificate simulator"
      >
        <Experiment />
      </section>

      <h2>Why DNS-01 fits private servers</h2>
      <p>
        Public websites usually prove ownership with <strong>HTTP-01</strong>,
        letting Let’s Encrypt connect straight to port 80. Private tailnet
        servers cannot answer public port 80, so Tailscale automates{" "}
        <strong>DNS-01</strong> instead.
      </p>
      <ol>
        <li>
          <strong>The private key stays on your box.</strong>{" "}
          <code>tailscaled</code> generates the TLS private key on the home
          server and keeps it local.
        </li>
        <li>
          <strong>DNS proves ownership without open ports.</strong> Tailscale
          places a temporary <code>_acme-challenge</code> TXT record in public
          DNS under your <code>ts.net</code> domain.
        </li>
        <li>
          <strong>Let’s Encrypt verifies the TXT record.</strong> Once public
          DNS confirms the token, Let’s Encrypt signs a real leaf certificate
          for <code>homebox.otter-pike.ts.net</code>.
        </li>
      </ol>

      <h2>Two layers of encryption working together</h2>
      <ul>
        <li>
          <strong>WireGuard protects the transport.</strong> It authenticates
          devices and encrypts packets across Wi-Fi, 5G, and DERP relays.
        </li>
        <li>
          <strong>HTTPS satisfies the browser.</strong> Your browser cannot see
          WireGuard underneath, so a real TLS certificate for the{" "}
          <code>ts.net</code> hostname unlocks the padlock, WebAuthn passkeys,
          and modern web APIs.
        </li>
      </ul>
    </>
  );
}
