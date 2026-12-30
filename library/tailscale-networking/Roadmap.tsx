export function Roadmap() {
  return (
    <section className="prose mt-12">
      <h2>Where to go next</h2>
      <ul>
        <li>
          <strong>Lock down who reaches what.</strong> Explore{" "}
          <a href="https://tailscale.com/docs/features/access-control/grants">
            Tailscale grants
          </a>{" "}
          to restrict a shared phone or tagged service to specific destinations
          and ports.
        </li>
        <li>
          <strong>Reach LAN-only gear from away.</strong> Set up a{" "}
          <a href="https://tailscale.com/docs/features/subnet-routers">
            subnet router
          </a>{" "}
          so one Linux box bridges your tailnet to home devices like a printer
          or router admin page that cannot run Tailscale themselves.
        </li>
        <li>
          <strong>Route all traffic through home on untrusted Wi-Fi.</strong>{" "}
          Compare split routing with a full{" "}
          <a href="https://tailscale.com/docs/features/exit-nodes">exit node</a>{" "}
          when you want every public request to leave from your home network.
        </li>
        <li>
          <strong>Inspect real tunnels from the terminal.</strong> Try{" "}
          <code>tailscale netcheck</code> and <code>tailscale ping</code> in the{" "}
          <a href="https://tailscale.com/docs/reference/tailscale-cli">
            Tailscale CLI reference
          </a>{" "}
          to watch whether a peer path is direct UDP or relayed through DERP.
        </li>
      </ul>
    </section>
  );
}
