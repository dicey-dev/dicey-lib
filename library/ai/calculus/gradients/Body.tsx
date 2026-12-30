import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A courier model learns minutes per kilometre and minutes per stop. Can
        one training step raise the first <Term id="weight">weight</Term> and
        lower the second?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Start at (2, 3). Move only the stop
        weight b to 2. Which entry of the gradient becomes zero?
      </p>
      <section
        className="ai-lab"
        aria-label="Explore partial derivatives and a downhill step on a contour map"
      >
        <Experiment />
      </section>
      <h2>Look down on a bowl</h2>
      <p>
        Imagine three training examples. One measures a kilometre of riding at 4
        minutes. Two measure a stop at 2 minutes each. We add the three squared
        misses.
      </p>
      <pre>
        <code>{`L = (a − 4)² + 2(b − 2)²
∂L/∂a = 2(a − 4)
∂L/∂b = 4(b − 2)`}</code>
      </pre>
      <p>
        Here <em>a</em> is the riding weight and <em>b</em> is the stop weight.
        Each ∂ marks a <Term id="partial-derivative">partial derivative</Term>.
        Vary one weight while holding the other still.
      </p>
      <p>
        Each oval connects points of equal <Term id="loss">loss</Term>. The
        ovals are narrower vertically because a one-unit miss on stops counts
        twice. The centre marks the best pair.
      </p>
      <h2>Put the two slopes together</h2>
      <ol>
        <li>
          <strong>Read across.</strong> At (2, 3), the slope for riding is −4.
          Raising <em>a</em> a little helps.
        </li>
        <li>
          <strong>Read up.</strong> The slope for stops is +4. Lowering{" "}
          <em>b</em> a little helps.
        </li>
        <li>
          <strong>Step downhill.</strong> The pair (−4, 4) is the{" "}
          <Term id="gradient">gradient</Term>. Subtract a quarter of each entry
          from its weight. The new point (3, 2) has loss 1, down from 6.
        </li>
      </ol>
      <p>
        The gradient points steepest uphill when both axes use the same scale.{" "}
        <Term id="gradient-descent">Gradient descent</Term> steps the other way.
        The fraction sets the <Term id="learning-rate">learning rate</Term>.
      </p>
      <p>
        Here the two terms are separate. In a language model, weights interact,
        so changing one can change many other slopes.
      </p>
    </>
  );
}
