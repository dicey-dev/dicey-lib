import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        The word “bank” could sit beside a river or hold your savings. Give
        “fish” and “loan” two numbers each to track those clues.
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Start with both scales at 1. If you halve
        both, will the sum point in a new direction?
      </p>
      <section className="ai-lab" aria-label="Scale and add two token vectors">
        <Experiment />
      </section>
      <h2>Read the tip of the arrow</h2>
      <p>
        A <Term id="vector">vector</Term> is an ordered list of numbers. Draw it
        as an arrow from zero. Each number tells you how far to travel along one
        axis.
      </p>
      <ol>
        <li>
          <strong>Start with fish.</strong> Its coordinates (2, 1) take you two
          squares right and one up.
        </li>
        <li>
          <strong>Add loan.</strong> From that tip, go one right and two up. The
          sum reaches (3, 3).
        </li>
        <li>
          <strong>Try Equal blend.</strong> Each arrow shrinks by half. The sum
          still points northeast and ends at (1.5, 1.5).
        </li>
      </ol>
      <pre>
        <code>{`mix = a × fish + b × loan`}</code>
      </pre>
      <p>
        The scales <em>a</em> and <em>b</em> multiply every coordinate of their
        arrows. Adding the results gives a{" "}
        <Term id="linear-combination">linear combination</Term>. Set one scale
        below zero to reverse its arrow.
      </p>
      <h2>Where the numbers come from</h2>
      <p>
        A language model learns an <Term id="embedding">embedding</Term> for
        each <Term id="token">token</Term>, a chunk of text. We named two axes
        for this example. Real embeddings spread clues across many coordinates
        that can be hard to name individually.
      </p>
      <p>
        <Term id="attention">Attention</Term> mixes vectors derived from these
        embeddings. In a standard attention blend, the scales are nonnegative
        shares that add to one. Try 0.75 for fish and 0.25 for loan.
      </p>
    </>
  );
}
