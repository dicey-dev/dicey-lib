import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Your Linux home server runs two private web apps, Photos on local port{" "}
        <code>8080</code> and Notes on local port <code>9000</code>. Both work
        over Tailscale, yet how you expose them shapes the phone URL, HTTPS
        trust, and how safely you can share one app with someone else.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Which setup lets a guest phone open Photos at a clean port-443 HTTPS URL
        without ever reaching Notes or the Linux host identity? Compare all
        three modes for both callers below.
      </p>

      <section
        className="ai-lab"
        aria-label="Service exposure comparison lab"
      >
        <Experiment />
      </section>

      <h2>Choosing the right boundary</h2>
      <ul>
        <li>
          <strong>Host Tailscale (direct ports).</strong> Fastest way to reach
          any port on <code>homebox</code>, including non-HTTP protocols like
          SSH or databases. You remember port numbers, browsers show plain HTTP
          warnings unless each app manages TLS itself, and both apps share one
          host identity.
        </li>
        <li>
          <strong>Tailscale Serve.</strong> Turns the host’s{" "}
          <code>tailscaled</code> into a private HTTPS reverse proxy. Your apps
          can bind strictly to <code>127.0.0.1</code> so they stay invisible on
          your home LAN, while your phone gets an automatic trusted padlock.
          Multiple apps still share <code>homebox</code> by using extra HTTPS
          ports or URL paths.
        </li>
        <li>
          <strong>Per-service Tailscale identity.</strong> Gives each app its
          own tailnet node, WireGuard key, <code>100.x</code> IP, MagicDNS name,
          and Let’s Encrypt certificate on port <code>443</code>, whether built
          into the app with <code>tsnet</code> or paired with its own Tailscale
          instance. Access rules can grant a guest <code>tag:photos</code> with
          zero route to <code>tag:notes</code> or the Linux host.
        </li>
      </ul>

      <h2>A simple rule of thumb</h2>
      <ol>
        <li>
          <strong>Quick personal test or non-HTTP tool.</strong> Use plain
          host Tailscale.
        </li>
        <li>
          <strong>One primary web app on a server you own alone.</strong> Use{" "}
          <code>tailscale serve</code> to keep the app on loopback and gain
          effortless HTTPS.
        </li>
        <li>
          <strong>Multiple web apps, clean bookmarks, or selective sharing.</strong>{" "}
          Give each service its own Tailscale identity so URLs stay portable and
          access boundaries stay crisp.
        </li>
      </ol>
    </>
  );
}
