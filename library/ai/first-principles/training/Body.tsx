import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        The courier app multiplies distance by a <Term id="weight">weight</Term>{" "}
        in minutes per kilometre. Can five rides teach it a good weight?
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Set the weight to 6. Which way will one training step move it?
      </p>

      <section
        className="ai-lab"
        aria-label="Travel time training and gradient descent lab"
      >
        <Experiment />
      </section>

      <h2>Read the two graphs</h2>
      <ul>
        <li>
          <strong>Each gap is an error.</strong> At 6 minutes per kilometre, the
          model predicts 12 minutes for a 2 km ride that took 7. The error is +5
          minutes.
        </li>
        <li>
          <strong>The bowl shows <Term id="loss">loss</Term>.</strong> Square
          each error, then average the squares. This{" "}
          <Term id="mean-squared-error">mean squared error</Term> gives big
          misses more weight.
        </li>
      </ul>
      <pre>
        <code>{`error = (weight × distance) − actual
MSE   = (1 / n) × Σ error²`}</code>
      </pre>
      <p>
        Here <em>n</em> is the number of training trips and <em>Σ</em> sums
        every trip&apos;s squared error. Squaring keeps all misses positive and
        penalizes large misses more heavily.
      </p>

      <h2>Take a downhill step</h2>
      <p>
        The <Term id="gradient">gradient</Term> is the slope of the loss curve.
        At 6 the slope is positive, so subtracting a small fraction of it lowers
        the weight. Repeating this is{" "}
        <Term id="gradient-descent">gradient descent</Term>.
      </p>
      <p>
        A neural network uses the same idea to adjust many weights across
        layers.
      </p>

      <h2>Check a new ride</h2>
      <p>
        A <Term id="held-out-set">held-out trip</Term> plays no part in
        training. It tests how well the pattern carries over. Even the best line
        here misses delays from rain or hills because it only sees distance.
      </p>
    </>
  );
}
