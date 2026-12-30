import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A <Term id="token">token</Term> searches earlier words with a{" "}
        <Term id="vector">vector</Term> called a <Term id="query">query</Term>.
        It points northeast in this example, and each candidate offers a vector
        called a <Term id="key">key</Term>.
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Turn the key to 90 degrees from the
        query. Can a longer key rescue the score?
      </p>
      <section
        className="ai-lab"
        aria-label="Compare dot product and cosine similarity"
      >
        <Experiment />
      </section>
      <h2>One score from two arrows</h2>
      <p>
        Multiply matching coordinates and add the products. This{" "}
        <Term id="dot-product">dot product</Term> measures how far the key
        points along the query, multiplied by the query’s length.
      </p>
      <pre>
        <code>{`q = (1, 1)
k = (x, y)
q · k = 1 × x + 1 × y`}</code>
      </pre>
      <p>
        Here <em>q</em> is the query and <em>x</em> and <em>y</em> are the key’s
        coordinates. The dot between vectors asks for their dot product.
      </p>
      <ul>
        <li>
          <strong>At 45°</strong> the starting key (0, 2) scores 2. The
          projection dot shows where the key’s tip falls straight onto the query
          line.
        </li>
        <li>
          <strong>At 90°</strong> the coordinates cancel. Stretching the key
          still gives zero.
        </li>
        <li>
          <strong>Beyond 90°</strong> the projection falls behind the origin and
          the score turns negative.
        </li>
      </ul>
      <h2>Separate length from direction</h2>
      <p>
        Return to 45° and double the length from 1 to 2. The score doubles.
        Divide the score by both vector lengths to get{" "}
        <Term id="cosine-similarity">cosine similarity</Term>. It stays near
        0.71 because the angle stays fixed. Both vectors need a nonzero length
        for this comparison.
      </p>
      <p>
        In standard transformer <Term id="attention">attention</Term>, the model
        scales dot products and runs <Term id="softmax">softmax</Term> to turn
        them into shares across the visible keys. A score of zero can still earn
        a share.
      </p>
    </>
  );
}
