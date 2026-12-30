import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        A network with two hidden layers predicts 6 minutes for a 2 km ride that
        took 8. How does the first layer know which way to move when it never
        sees the <Term id="target">target</Term> directly?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Trace backward from the loss. Will the
        first weight get a smaller slope than the second just because it is
        farther from the answer?
      </p>
      <section
        className="ai-lab"
        aria-label="Trace a forward pass, backpropagation and a weight update"
      >
        <Experiment />
      </section>
      <h2>Keep the values from the forward pass</h2>
      <p>
        A deep network passes each layer’s output into the next. Here each
        hidden layer has just one <Term id="relu">ReLU</Term>{" "}
        <Term id="neuron">neuron</Term>. The final calculation adds 2 minutes
        for pickup.
      </p>
      <pre>
        <code>{`h = ReLU(2 × a)
k = ReLU(h × b)
t = k + 2
L = (t − 8)²`}</code>
      </pre>
      <p>
        Weights <em>a</em> and <em>b</em> start at 1 and 2. The hidden values{" "}
        <em>h</em> and <em>k</em> are 2 and 4. Predicted time <em>t</em> is 6
        and <Term id="loss">loss</Term> <em>L</em> is 4.
      </p>
      <h2>Read the slopes from bottom to top</h2>
      <ol>
        <li>
          <strong>Start at loss.</strong> Loss changes one for one with itself.
          The slope with respect to time is twice the miss, or −4. Adding a
          fixed pickup time passes that slope through unchanged.
        </li>
        <li>
          <strong>Split at the product.</strong> Both ReLUs have positive
          inputs, so each passes slopes through. For weight <em>b</em>, multiply
          −4 by its input <em>h</em> to get −8. For <em>h</em>, multiply −4 by{" "}
          <em>b</em> to get −8.
        </li>
        <li>
          <strong>Reach the first weight.</strong> Multiply the slope at{" "}
          <em>h</em> by the 2 km input. The slope for <em>a</em> is −16, twice
          as large as the one for <em>b</em>.
        </li>
      </ol>
      <p>
        <Term id="backpropagation">Backpropagation</Term> reuses these{" "}
        <Term id="chain-rule">chain-rule</Term> slopes. When a value feeds
        several paths, their contributions add. This lets a language model
        compute <Term id="gradient">gradients</Term> across many layers in one
        backward pass.
      </p>
      <h2>Update after the backward pass</h2>
      <p>
        <Term id="gradient-descent">Gradient descent</Term> subtracts 0.025
        times each slope from the original weights. They become 1.4 and 2.2. The
        new prediction is 8.16 minutes and loss falls to 0.0256.
      </p>
      <p>
        Try a negative first weight. Its ReLU is flat, so small changes have no
        effect. The second weight multiplies zero. Both gradients vanish even
        with a large miss. We use slope zero at the ReLU corner.
      </p>
      <p>
        In the café assistant, the travel predictor learns from several rides.
        Look for the same three steps there as you trace a request from route to
        reply.
      </p>
    </>
  );
}
