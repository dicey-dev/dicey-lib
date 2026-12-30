import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Your image ships with <code>/data/seed.db</code>. You mount an empty
        host folder at <code>/data</code>, and the app says the file is missing.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Swap the folder for a brand new named volume. Will the app find{" "}
        <code>seed.db</code>?
      </p>

      <section className="ai-lab" aria-label="Volumes and bind mounts lab">
        <Experiment />
      </section>

      <h2>A mount covers a path</h2>
      <p>
        Image layers merge. A mount doesn’t. The kernel attaches another
        directory at <code>/data</code>, and whatever sat there is out of view.
        The image still has its copy.
      </p>
      <ul>
        <li>
          <strong>Nothing mounted.</strong> New files go into the container’s
          writable layer and vanish with it.
        </li>
        <li>
          <Term id="bind-mount">Bind mount</Term>. You choose the host folder,
          or a single file. An empty folder looks empty to the app. A file
          covers only that file.
        </li>
        <li>
          <Term id="named-volume">Named volume</Term>. Docker chooses the
          folder. If the volume is empty, Docker first copies in the image’s
          files from that path.
        </li>
      </ul>
      <p>
        That first copy is why the volume has <code>seed.db</code>. It happens
        only while the volume is empty. A newer image with a newer{" "}
        <code>seed.db</code> won’t update it.
      </p>

      <h2>Two names for one mechanism</h2>
      <p>
        By default, a volume is a host directory under{" "}
        <code>/var/lib/docker/volumes</code>. Docker mounts it into the
        container’s mount <Term id="namespace">namespace</Term> much like your
        own folder. Both live outside the container, so both survive when you
        replace it.
      </p>
      <p>
        <code>docker compose down</code> keeps named volumes. Adding{" "}
        <code>-v</code> deletes the ones your Compose file declares.
      </p>

      <h2>Ownership is a number</h2>
      <p>
        The kernel compares user IDs and ignores names. By default, user 1000 in
        the container is user 1000 on the host. If your app runs as user 1000
        and root owns the host folder, the app may read it and still fail to
        write.
      </p>
    </>
  );
}
