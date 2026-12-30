export function Roadmap() {
  return (
    <section className="prose mt-12">
      <h2>Where to go next</h2>
      <ul>
        <li>
          <strong>Build a tiny container runtime.</strong> Work through{" "}
          <a href="https://github.com/lizrice/containers-from-scratch">
            Liz Rice’s containers from scratch
          </a>
          . Remove the PID namespace and predict what <code>ps</code> will show.
        </li>
        <li>
          <strong>Connect two containers by hand.</strong> Follow{" "}
          <a href="https://labs.iximiuz.com/tutorials/container-networking-from-scratch">
            Ivan Velichko’s networking tutorial
          </a>{" "}
          to join two network namespaces with virtual cables and a bridge.
        </li>
        <li>
          <strong>Time a stop.</strong> Run <code>docker stop</code> on a test
          container. If it takes ten seconds, use{" "}
          <a href="https://docs.docker.com/compose/support-and-feedback/faq/">
            the Compose guide
          </a>{" "}
          to get the signal to your app.
        </li>
      </ul>
    </section>
  );
}
