import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        “The robot” and “The otter” start with the same word. Pick the next
        piece of text, or <strong>token</strong>, and watch the odds change.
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
        Turn up the <strong>temperature</strong> and the odds spread more
        evenly.
      </p>
      <ol>
        <li>
          <strong>Tokenize.</strong> Split the prompt into pieces and give each
          an ID.
        </li>
        <li>
          <strong>Embed.</strong> Look up a learned list of numbers, or vector,
          for each ID.
        </li>
        <li>
          <strong>Score.</strong> Use the context to score possible next tokens.{" "}
          <strong>Softmax</strong> turns scores into probabilities.
        </li>
        <li>
          <strong>Sample.</strong> Draw a token, add it to the context and
          predict again.
        </li>
      </ol>

      <h2>Where the odds come from</h2>
      <p>
        During <strong>pretraining</strong>, the text supplies its own answers.
        In “The robot”, the target after “The” is “robot”. Gradient descent
        adjusts weights to make observed continuations more likely.
      </p>
      <p>
        During generation, the model uses its own picks. Even a mistake becomes
        context for the next prediction.
      </p>
    </>
  );
}
