import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        The café now closes at 8 pm. Your assistant says 6 pm, then accepts your
        correction.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        After you correct the time, what will a fresh chat say?
      </p>

      <section
        className="ai-lab"
        aria-label="Context, retrieval, and weight updates lab"
      >
        <Experiment />
      </section>

      <h2>What survives a fresh chat?</h2>
      <ul>
        <li>
          <strong>Chat context.</strong> Your correction steers the reply while
          it’s in the <Term id="context-window">prompt context</Term>. A fresh
          chat here starts empty.
        </li>
        <li>
          <Term id="retrieval">Retrieval</Term>. The saved note survives. The
          app has to fetch it again for the model to see it.
        </li>
        <li>
          <strong>Training.</strong> Two steps shift this model’s{" "}
          <Term id="weight">weight</Term> enough to favour 8 pm. That preference
          carries into the next chat.
        </li>
      </ul>

      <h2>Which fix fits?</h2>
      <p>
        Generating a reply is called <Term id="inference">inference</Term>. The
        weights stay fixed. For changing hours, update the saved note and check
        that the app retrieves it.
      </p>
      <p>
        Training changes the weights and can affect other answers. Save it for
        patterns you want the model to learn across many examples.
      </p>
    </>
  );
}
