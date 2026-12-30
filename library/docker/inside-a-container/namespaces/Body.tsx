import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        On the server, <code>ps</code> lists your web app as process 4312. Run{" "}
        <code>ps</code> inside its container and the same app is process 1.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Share the host’s process IDs with the app. What PID will it see for
        itself, and will it still have its own files?
      </p>

      <section className="ai-lab" aria-label="Namespace views lab">
        <Experiment />
      </section>

      <h2>One process all along</h2>
      <p>
        The app’s <Term id="pid">PID</Term> becomes 4312 and its files stay put.
        The kernel runs one process throughout. Each switch changes one answer
        the kernel gives it.
      </p>
      <p>
        That private set of answers is a <Term id="namespace">namespace</Term>.
        A container is an ordinary process placed in several of them.
      </p>
      <ul>
        <li>
          <strong>PID namespace.</strong> Which processes exist and how they are
          numbered.
        </li>
        <li>
          <strong>Mount namespace.</strong> Which filesystems appear at which
          paths.
        </li>
        <li>
          <strong>Network namespace.</strong> Which interfaces, addresses and
          ports exist. This decides what <code>localhost</code> means.
        </li>
        <li>
          <strong>UTS namespace.</strong> Which hostname the process reads.
        </li>
      </ul>

      <h2>The view works one way</h2>
      <p>
        It’s tempting to picture a small machine sealed off from the server. The
        host can still see and signal the app, because its PID namespace is the
        parent of the container’s. The app can’t look back up.
      </p>
      <p>
        Every container also shares the host’s kernel. Namespaces change what a
        process sees. They don’t give it a kernel of its own.
      </p>

      <details>
        <summary>Try the odd case with ps</summary>
        <p>
          Keep process IDs private and share the files. The app is PID 1, yet{" "}
          <code>ps</code> lists the host’s processes. That command reads{" "}
          <Term id="proc">/proc</Term>, which is a filesystem. Docker mounts a
          fresh <code>/proc</code> so both views agree.
        </p>
      </details>
    </>
  );
}
