import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        The model predicts 6 minutes for a 2 km trip that took 8. How much would
        the squared miss change if you nudged the <Term id="weight">weight</Term>{" "}
        up by 0.1 minute per kilometre?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Try weight 4 on that same trip. If the
        local loss slope is zero, will a step of 0.1 leave the loss exactly
        unchanged?
      </p>
      <section
        className="ai-lab"
        aria-label="Trace weight sensitivity through minutes and squared loss"
      >
        <Experiment />
      </section>
      <h2>Multiply the two local rates</h2>
      <p>
        Read each pair of bars on its own scale. The first change passes through
        two calculations before it reaches the <Term id="loss">loss</Term>.
      </p>
      <ol>
        <li>
          <strong>Weight to time.</strong> Each extra minute per kilometre adds
          2 minutes to this ride. A step of 0.1 adds 0.2 minutes.
        </li>
        <li>
          <strong>Time to loss.</strong> At 6 minutes the signed miss is −2. The
          slope of its square is twice that, or −4 per minute.
        </li>
        <li>
          <strong>Weight to loss.</strong> Multiply −4 by 2 to get −8. A weight
          change of 0.1 should lower loss by about 0.8.
        </li>
      </ol>
      <pre>
        <code>{`t = 2 × w
L = (t − 8)²
dL/dw = dL/dt × dt/dw
      = −4 × 2 = −8`}</code>
      </pre>
      <p>
        Here <em>t</em> is predicted time, <em>w</em> is weight and <em>L</em>{" "}
        is loss. The <Term id="chain-rule">chain rule</Term> links the two
        slopes through their shared intermediate value, time.
      </p>
      <h2>Check the estimate</h2>
      <p>
        At 6.2 minutes the loss is 3.24, a drop of 0.76. The{" "}
        <Term id="derivative">derivative</Term> is exact at the starting point.
        Using it across a whole step introduces a small error.
      </p>
      <p>
        At weight 4 the model is exactly right. The slope is zero, yet a step to
        4.1 adds 0.04 to loss. <Term id="backpropagation">Backpropagation</Term>{" "}
        uses these local rates to trace how early layers affect a language
        model’s final loss.
      </p>
    </>
  );
}
