export function Roadmap() {
  return (
    <section className="prose mt-12">
      <h2>Where to go next</h2>
      <ul>
        <li>
          <strong>Train one neuron.</strong> Follow{" "}
          <a href="https://karpathy.ai/zero-to-hero.html">
            Karpathy’s micrograd lesson
          </a>{" "}
          to trace how one weight changes the output.
        </li>
        <li>
          <strong>Build a language model.</strong> Use{" "}
          <a href="https://docs.pytorch.org/tutorials/beginner/basics/intro.html">
            PyTorch’s basics
          </a>{" "}
          to train a small network. Can it beat simple character counts on new
          text?
        </li>
        <li>
          <strong>Build a transformer.</strong> Start with one causal attention
          head. Then stack layers in the first{" "}
          <a href="https://cs336.stanford.edu/spring2025/">
            Stanford CS336 assignment
          </a>
          .
        </li>
        <li>
          <strong>Test the café assistant.</strong> Use{" "}
          <a href="https://hamel.dev/blog/posts/evals/">
            Hamel Husain’s evaluation guide
          </a>{" "}
          to catch outdated hours and answers with no evidence.
        </li>
      </ul>
    </section>
  );
}
