import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A model needs to turn the same <Term id="token">token</Term> into a{" "}
        <Term id="query">query</Term> and a <Term id="key">key</Term>. How can
        two sets of <Term id="weight">weights</Term> give the same input
        different jobs?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Choose Flatten, then switch between fish
        (2, 1) and loan (1, 2). Which output coordinate still tells them apart?
      </p>
      <section
        className="ai-lab"
        aria-label="Transform token vectors and a unit grid"
      >
        <Experiment />
      </section>
      <h2>Apply a whole table of weights</h2>
      <p>
        A <Term id="matrix">matrix</Term> stacks rows of numbers. Take the{" "}
        <Term id="dot-product">dot product</Term> of each row with the same
        input <Term id="vector">vector</Term>. Read the answers from top to
        bottom to make the output.
      </p>
      <pre>
        <code>{`Shear     Input   Output
[1  1]     [2]      [3]
[0  1]  ×  [1]   =  [1]`}</code>
      </pre>
      <p>
        Each bracketed row on the left gives weights for the two input
        coordinates. Try Shear with fish.
      </p>
      <ol>
        <li>
          <strong>Across.</strong> The first row adds both coordinates, giving 2
          + 1 = 3.
        </li>
        <li>
          <strong>Up.</strong> The second row keeps only the height, giving 0 ×
          2 + 1 × 1 = 1.
        </li>
      </ol>
      <h2>Watch the whole grid move</h2>
      <p>
        The same rule sends every point to a new location. Shear slides higher
        points farther right. Swap exchanges the axes. Flatten keeps the sum and
        sets the height to zero, squeezing the grid onto a line.
      </p>
      <p>
        Both tokens now land at (3, 0). A later layer seeing only that output
        has no way to recover which came first.
      </p>
      <p>
        In a transformer, separate learned matrices produce queries, keys and
        the <Term id="value">values</Term> that{" "}
        <Term id="attention">attention</Term> blends. Each row can pick out a
        different combination of clues.
      </p>
    </>
  );
}
