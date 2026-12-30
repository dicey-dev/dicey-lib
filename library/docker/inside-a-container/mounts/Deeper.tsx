"use client";

import { useState } from "react";
import { Term } from "@/components/term";
import { Choice } from "../../Choice";

type Mount = "file" | "folder";
type Save = "in-place" | "replace";

export function Deeper() {
  const [mount, setMount] = useState<Mount>("file");
  const [save, setSave] = useState<Save | null>(null);
  const hostFile = save === "replace" ? 702 : 701;
  const stale = mount === "file" && save === "replace";
  const appFile = stale ? 701 : hostFile;
  return (
    <>
      <p>
        You mount one config file into a container. You edit it on the host,
        restart nothing, and the container keeps reading the old text.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Your editor saves by writing a new file and renaming it over the old
        one. Which file does the container still have?
      </p>
      <section className="ai-lab grid gap-4" aria-label="Edited config lab">
        <Choice
          label="What you mounted"
          options={[
            ["file", "app.conf"],
            ["folder", "Its folder"],
          ]}
          value={mount}
          onChange={(next) => {
            setMount(next);
            setSave(null);
          }}
        />
        <div>
          <div className="mb-2 font-semibold">
            Save the new text on the host
          </div>
          <div className="lab-controls">
            <button type="button" onClick={() => setSave("in-place")}>
              Write in place
            </button>
            <button type="button" onClick={() => setSave("replace")}>
              Replace by rename
            </button>
          </div>
        </div>
        <dl className="lab-chart grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
          <dt>Host opens</dt>
          <dd className="font-mono text-sm">
            inode {hostFile} · {save ? "new" : "old"} text
          </dd>
          <dt>Container opens</dt>
          <dd className="font-mono text-sm">
            inode {appFile} · {save && !stale ? "new" : "old"} text
          </dd>
        </dl>
        <div className="lab-output" role="status">
          {!save
            ? "Both paths lead to the same file."
            : stale
              ? "The name moved to a new file. The mount still holds the old one."
              : save === "replace"
                ? "The container looks the name up in the shared folder and finds the new file."
                : "The same file changed, so both sides read the new text."}
        </div>
        <p className="lab-caption m-0">
          An inode number identifies a file. These are made up. Each button
          starts from the original file.
        </p>
      </section>

      <h2>A file mount follows the inode</h2>
      <p>
        Linux identifies a file on a filesystem by its{" "}
        <Term id="inode">inode</Term> number. A name is an entry in a folder
        that points to an inode. When you mount a single file, you mount that
        inode.
      </p>
      <p>
        Many editors and deployment tools save by rename, because readers then
        see either the whole old file or the whole new one. The name now points
        somewhere else.
      </p>
      <h2>Two ways out</h2>
      <ul>
        <li>
          <strong>Mount the folder.</strong> The container looks up the name on
          each open and finds the current file.
        </li>
        <li>
          <strong>Recreate the container.</strong> Docker sets up the mount
          again using the file that has the name now.
        </li>
      </ul>
      <p>
        The app also has to read the file again. Many load their configuration
        only once, at startup.
      </p>
    </>
  );
}
