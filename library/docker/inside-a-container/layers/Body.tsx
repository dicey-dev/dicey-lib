import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Your image carries a 300 MB archive that the app no longer needs. You
        open a shell in the running container and delete it.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        How many megabytes will the image lose?
      </p>

      <section className="ai-lab" aria-label="Image layers lab">
        <Experiment />
      </section>

      <h2>Why the image kept its size</h2>
      <p>
        The image loses nothing. Its layers are read-only, and every container
        from that image shares them. Your changes go into a thin writable layer
        on top.
      </p>
      <ul>
        <li>
          <strong>Read.</strong> The kernel looks from the top layer down and
          shows the first match.
        </li>
        <li>
          <strong>Edit.</strong> The first write copies the whole file into the
          writable layer. This is <Term id="copy-up">copy-up</Term>.
        </li>
        <li>
          <strong>Delete.</strong> A marker called a{" "}
          <Term id="whiteout">whiteout</Term> hides the file below it.
        </li>
      </ul>
      <p>
        Linux calls this an{" "}
        <Term id="overlay-filesystem">overlay filesystem</Term>. It merges the
        layers into the single tree your app sees.
      </p>

      <h2>The same rule shapes a build</h2>
      <p>
        Steps that change files each add a layer. This build deletes the archive
        too late.
      </p>
      <pre>
        <code>{`RUN curl -o /tmp/a.tar $URL
RUN tar -xf /tmp/a.tar -C /app
RUN rm /tmp/a.tar`}</code>
      </pre>
      <p>
        The download step’s layer already holds the archive. The last step only
        adds a marker. Do all three jobs in one step and the finished layer
        never contains the archive.
      </p>
      <pre>
        <code>{`RUN curl -o /tmp/a.tar $URL \\
 && tar -xf /tmp/a.tar -C /app \\
 && rm /tmp/a.tar`}</code>
      </pre>
      <p>
        The same goes for a password or key. A{" "}
        <Term id="build-secret">build secret</Term>, mounted with{" "}
        <code>RUN --mount=type=secret</code>, is there for one step and never
        enters a layer.
      </p>

      <details>
        <summary>When changing an owner stores files twice</summary>
        <p>
          Changing a file’s owner also triggers a copy. A step like{" "}
          <code>RUN chown -R app /app</code> can store every file a second time.
          Set the owner as you copy with <code>COPY --chown</code>.
        </p>
      </details>
    </>
  );
}
