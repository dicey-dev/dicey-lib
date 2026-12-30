import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        “The robot” and “The otter” start with the same word. Pick the next
        piece of text, or <Term id="token">token</Term>, and watch the odds
        change.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Will “robot” and “otter” favour the same next token? Try each at
        temperature 1.
      </p>

      <section className="ai-lab" aria-label="Next-token prediction lab">
        <Experiment />
      </section>

      <h2>How a reply grows</h2>
      <p>
        After “robot”, “un” leads at 50%. After “otter”, “clean” leads at 60%.
        Turn up the <Term id="temperature">temperature</Term> and the odds
        spread more evenly.
      </p>
      <ol>
        <li>
          <strong>Tokenize.</strong> Split the prompt into pieces and give each
          an ID.
        </li>
        <li>
          <strong>Embed.</strong> Look up a learned list of numbers, or{" "}
          <Term id="vector">vector</Term>, for each ID.
        </li>
        <li>
          <strong>Score.</strong> Use the context to assign a raw score, or{" "}
          <Term id="logit">logit</Term>, to every possible next token, then run{" "}
          <Term id="softmax">softmax</Term> to turn scores into probabilities.
        </li>
        <li>
          <strong>Sample.</strong> Draw a token, add it to the context and
          predict again.
        </li>
      </ol>

      <h2>Where the odds come from</h2>
      <p>
        During <Term id="pretraining">pretraining</Term>, the text supplies its
        own answers. In “The robot”, the target after “The” is “robot”.{" "}
        <Term id="gradient-descent">Gradient descent</Term> adjusts weights to
        make observed continuations more likely.
      </p>
      <p>
        During generation, the model uses its own picks. Even a mistake becomes
        context for the next prediction.
      </p>
    </>
  );
}
