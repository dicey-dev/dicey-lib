import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Your home router drops unsolicited packets from the internet, and your
        mobile carrier hides your phone behind carrier-grade NAT. Neither side
        has a forwarded port, yet Tailscale still builds a direct peer-to-peer
        tunnel most of the time.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        With your phone on Hard NAT (5G CGNAT) and your home router on Easy NAT,
        can the two devices connect directly or must traffic stay on DERP? Step
        to Step 4, then switch the home router to Hard NAT too.
      </p>

      <section
        className="ai-lab"
        aria-label="NAT traversal and DERP fallback simulator"
      >
        <Experiment />
      </section>

      <h2>How two closed firewalls open a direct path</h2>
      <p>
        Home firewalls block strangers who initiate contact from outside, yet
        they gladly allow replies to packets your own device sent out first.
        Tailscale turns that rule into a direct handshake.
      </p>
      <ol>
        <li>
          <strong>STUN reveals outer ports.</strong> Each device sends a tiny
          UDP probe to a STUN server, which echoes back the public IP and port
          the router mapped for that socket.
        </li>
        <li>
          <strong>DERP synchronizes the jump.</strong> Both devices already
          keep an encrypted TLS link open to a nearby <strong>DERP</strong>{" "}
          relay. They pass short discovery pings over DERP so both fire UDP
          probes at the same moment.
        </li>
        <li>
          <strong>Outbound probes unlock both state tables.</strong> When your
          phone sends a UDP packet toward your home router and your home server
          sends one toward your phone, each firewall sees an outbound flow and
          accepts the peer’s incoming packet as a reply.
        </li>
      </ol>

      <h2>Why DERP feels like TURN, yet stays blind</h2>
      <p>
        When both routers randomize ports for every new destination, when a
        strict firewall filters by exact source port and extra port probing
        misses, or when Wi-Fi blocks UDP altogether, direct probes fail.
        Tailscale keeps your session alive by routing packets through DERP over
        standard HTTPS port 443.
      </p>
      <p>
        Even on DERP, every packet is still encrypted end to end by WireGuard
        before it leaves your phone. The relay sees only the destination public
        key and encrypted bytes, never your web requests or passwords.
      </p>
    </>
  );
}
