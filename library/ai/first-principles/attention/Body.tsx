import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>“We reached the bank to…” Are we going fishing or borrowing money?</p>
      <p className="prediction">
        <strong>Predict first</strong>
        Switch endings while focused on “bank”. Will the river and money
        percentages change?
      </p>

      <section className="ai-lab" aria-label="Causal attention and context lab">
        <Experiment />
      </section>

      <h2>Why “bank” stays tied</h2>
      <p>
        A <Term id="causal-mask">causal mask</Term> lets each{" "}
        <Term id="token">token</Term> see itself and earlier tokens. At “bank”,
        both sentences look identical. The 50/50 split is a choice in this
        example.
      </p>
      <p>
        Step forward twice. Now “fish” or “borrow” can look back at “bank”. The
        clue changes the prediction at this later position.
      </p>

      <h2>Follow the clue at “borrow”</h2>
      <ol>
        <li>
          The model compares the <Term id="query">query</Term> at “borrow” with
          the <Term id="key">keys</Term> of all visible tokens.
        </li>
        <li>
          “Bank” scores a strong match, so it gets a large share of the{" "}
          <Term id="attention">attention</Term>.
        </li>
        <li>
          Attention blends the tokens’ <Term id="value">values</Term> using
          those shares. The money clue in “borrow” tips the balance.
        </li>
      </ol>
      <p>
        The <Term id="context-window">context window</Term> limits how much text
        is available. Even within it, a similar phrase can draw attention away
        from a useful clue.
      </p>
    </>
  );
}
