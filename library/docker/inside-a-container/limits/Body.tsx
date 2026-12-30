import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A photo service has two limits. When it hits the first, pages load
        slowly. When it hits the second, the container dies.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>A request needs 200 ms of CPU work on one
        thread. The container may use half a CPU. How long will the request
        take?
      </p>

      <section className="ai-lab" aria-label="CPU and memory limits lab">
        <Experiment />
      </section>

      <h2>Why half a CPU takes 350 ms</h2>
      <p>
        Doubling 200 ms to 400 ms is a sensible guess. The limit works as a
        budget that refills every 100 ms, so the last wait never happens.
      </p>
      <ol>
        <li>
          <strong>Budget.</strong> Half a CPU gives 50 ms of CPU time per 100 ms
          period.
        </li>
        <li>
          <strong>Spend and wait.</strong> The request runs for 50 ms, then
          pauses for 50 ms. This happens three times.
        </li>
        <li>
          <strong>Finish.</strong> The fourth 50 ms completes the work. Three
          periods plus 50 ms makes 350 ms.
        </li>
      </ol>
      <p>
        Now set the limit to 1 and use four threads. They spend the 100 ms
        budget in 25 ms, then all four wait. This pause is called{" "}
        <Term id="throttling">throttling</Term>.
      </p>

      <h2>Why memory can’t wait</h2>
      <p>
        Switch the lab to Memory and drag past 256 MB. CPU time comes back every
        period. Memory stays occupied until something frees it. The kernel first
        drops cached file data, which it can load again.
      </p>
      <p>
        If the app’s own data still doesn’t fit, the kernel’s{" "}
        <Term id="oom-killer">out-of-memory killer</Term> ends a process in the
        container. Exit code 137 is 128 plus 9, the number of the kill signal.
      </p>

      <h2>Where the limits live</h2>
      <p>
        Both limits belong to a <Term id="cgroup">control group</Term>, or
        cgroup. The kernel counts everything its processes use. Docker writes
        the numbers into small files such as these.
      </p>
      <pre>
        <code>{`cpu.max      50000 100000
memory.max   268435456`}</code>
      </pre>
      <p>
        The first line allows 50,000 microseconds in every 100,000. The second
        is 256 MB in bytes. <Term id="namespace">Namespaces</Term> set what a
        process can see. Cgroups set how much it can use.
      </p>

      <details>
        <summary>What swap changes</summary>
        <p>
          <Term id="swap">Swap</Term> lets the kernel move app data to disk, so
          the container may slow down before it dies. If you set only a memory
          limit and the host has swap, Docker allows the same amount of swap on
          top.
        </p>
      </details>
    </>
  );
}
