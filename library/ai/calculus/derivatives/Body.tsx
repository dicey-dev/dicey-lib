import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A 1 km delivery took 4 minutes. A <Term id="weight">weight</Term> of 2
        minutes per kilometre misses by 2 minutes, giving a squared miss, or{" "}
        <Term id="loss">loss</Term>, of 4.
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Keep the weight at 2. Shrink the step
        from 1 to 0.01. Will the slope between the dots get closer to zero or
        farther away?
      </p>
      <section
        className="ai-lab"
        aria-label="Compare a step slope with a tangent on a loss curve"
      >
        <Experiment />
      </section>
      <h2>Look closer at one weight</h2>
      <ol>
        <li>
          <strong>Step from 2 to 3.</strong> Loss falls from 4 to 1. Divide the
          change in loss by the step size to get an average slope of −3.
        </li>
        <li>
          <strong>Step from 2 to 2.1.</strong> Loss falls to 3.61. A change of
          −0.39 over 0.1 gives a steeper slope of −3.9.
        </li>
        <li>
          <strong>Keep shrinking the step.</strong> The slope approaches −4.
          That limiting slope is the <Term id="derivative">derivative</Term> at
          2. The straight line with this slope through the dot is the tangent.
        </li>
      </ol>
      <pre>
        <code>{`L = (w − 4)²
dL/dw = 2 × (w − 4)`}</code>
      </pre>
      <p>
        Here <em>w</em> is the weight, <em>L</em> is loss and <em>dL/dw</em>{" "}
        tells how sensitive loss is to a small change in weight. For this bowl,
        the slope doubles the signed miss.
      </p>
      <h2>Use the sign to choose a direction</h2>
      <p>
        A negative slope says a small increase in weight lowers loss. Try 6 and
        the sign flips. At 4, the tangent lies flat and this bowl reaches its
        minimum.
      </p>
      <p>
        Training a language model also uses local slopes. A flat spot on a more
        complicated surface can have better points elsewhere.
      </p>
    </>
  );
}
