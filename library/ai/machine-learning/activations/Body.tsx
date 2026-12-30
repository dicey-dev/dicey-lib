import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A café allows 4 minutes of delay for the first 2 km and another 2
        minutes per kilometre after that. Can two straight-line calculations fit
        both stretches?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Keep the trip at 1 km and switch from
        Linear to ReLU. Which part of the graph changes?
      </p>
      <section
        className="ai-lab"
        aria-label="Switch a hidden neuron between linear and ReLU activations"
      >
        <Experiment />
      </section>
      <h2>Build one hidden neuron</h2>
      <p>
        A <Term id="neuron">neuron</Term> multiplies inputs by{" "}
        <Term id="weight">weights</Term>, adds a bias and applies a function
        called an <Term id="activation">activation</Term>. With many inputs the
        weighted sum is a <Term id="dot-product">dot product</Term>.
      </p>
      <ol>
        <li>
          <strong>Shift the input.</strong> Give distance a weight of 1 and a
          bias of −2. A 1 km trip gives 1 − 2 = −1.
        </li>
        <li>
          <strong>Apply <Term id="relu">ReLU</Term>.</strong> The rectified
          linear unit keeps positive values and sets everything else to zero.
          Our hidden output becomes 0.
        </li>
        <li>
          <strong>Read the result.</strong> Multiply by 2 and add 4. The
          predicted delay is 4 minutes. Try 3 km and it rises to 6.
        </li>
      </ol>
      <pre>
        <code>{`h = max(0, x − 2)
delay = 2 × h + 4`}</code>
      </pre>
      <p>
        Here <em>x</em> is distance, <em>h</em> is the hidden output and{" "}
        <em>max</em> picks the larger number. Moving the threshold shifts the
        bend.
      </p>
      <h2>Why more straight lines collapse</h2>
      <p>
        Switch back to Linear. Now the first layer passes negative values
        through. Substitute its output into the second layer.
      </p>
      <pre>
        <code>{`delay = 2 × (x − 2) + 4
      = 2 × x`}</code>
      </pre>
      <p>
        The two calculations reduce to one line. Even with many inputs,
        successive <Term id="matrix">matrix</Term> multiplications combine into
        one matrix. Biases combine into one offset. A map with that offset is
        called <Term id="affine">affine</Term>.
      </p>
      <p>
        Nonlinear activations let different inputs follow different slopes.
        Transformer feed-forward layers use this idea, often with smoother
        functions than ReLU.
      </p>
    </>
  );
}
