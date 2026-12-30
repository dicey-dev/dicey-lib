import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        <code>docker compose down</code> hangs for ten seconds. Then your server
        disappears in the middle of a request.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        An entrypoint script starts <code>./server</code> on its last line. When
        you stop the container, which of the two gets the signal?
      </p>

      <section className="ai-lab" aria-label="Container stop signal lab">
        <Experiment />
      </section>

      <h2>PID 1 plays by different rules</h2>
      <p>
        Docker first sends <Term id="sigterm">SIGTERM</Term>, a request to
        finish up. It goes to <Term id="pid">PID</Term> 1 and nowhere else. Here
        that’s the script, which passes nothing on.
      </p>
      <p>
        You might expect the signal to end the script. For most processes it
        would. The kernel protects PID 1 in a{" "}
        <Term id="namespace">namespace</Term> and drops any signal it has no
        handler for.
      </p>
      <p>
        After ten seconds Docker sends <Term id="sigkill">SIGKILL</Term>.
        Nothing can catch it, and when PID 1 dies the kernel ends every other
        process in the namespace.
      </p>

      <h2>Give the server a chance to finish</h2>
      <ol>
        <li>
          <strong>Hand over PID 1.</strong> End the script with{" "}
          <code>exec ./server</code>. The server replaces the shell and keeps
          its PID.
        </li>
        <li>
          <strong>Handle SIGTERM.</strong> Stop taking new requests, finish the
          current ones, then exit.
        </li>
      </ol>
      <pre>
        <code>{`#!/bin/sh
./migrate
exec ./server`}</code>
      </pre>
      <p>
        Compose’s <code>init: true</code> puts a small process at PID 1 to
        forward signals and clean up finished child processes. Your server is no
        longer PID 1, so an unhandled SIGTERM ends it at once. It still needs a
        handler to finish its work.
      </p>

      <h2>Who carries the signal</h2>
      <p>
        Compose asks the Docker daemon, <code>dockerd</code>. The daemon asks{" "}
        <code>containerd</code>, which looks after each container through a
        small helper called a <Term id="shim">shim</Term>.
      </p>
      <p>
        To start a container, the shim runs <Term id="runc">runc</Term>. That
        tool sets up the namespaces and <Term id="cgroup">cgroup</Term>, starts
        your process and exits. A stop takes the same path, and the shim runs{" "}
        <code>runc</code> again to send the signal.
      </p>
    </>
  );
}
