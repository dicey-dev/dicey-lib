import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        Of three models trained on five rides, one predicts every training time
        perfectly. Would you trust it with tomorrow’s deliveries?
      </p>
      <p className="prediction">
        <strong>Predict first</strong> Compare Line with Join the dots. Which
        will have the lower error on five fresh validation rides? Pick a model
        before revealing the test rides.
      </p>
      <section
        className="ai-lab"
        aria-label="Compare training, validation and test errors"
      >
        <Experiment />
      </section>
      <h2>Give each ride a job</h2>
      <p>
        The distance is a <Term id="feature">feature</Term>, an input available
        when we predict. The recorded time is the{" "}
        <Term id="target">target</Term> we want to predict. Each set contains
        different rides at the same five distances.
      </p>
      <ol>
        <li>
          <strong>Train.</strong> Use the first set to fit each model. The
          constant learns the average time, the line learns a trend and the
          flexible model connects every observation.
        </li>
        <li>
          <strong>Validate.</strong> Compare the models on fresh rides. Choosing
          the winner uses information from these rides.
        </li>
        <li>
          <strong>Test.</strong> Lock the choice and measure its error on
          untouched <Term id="held-out-set">held-out rides</Term>. Repeatedly
          tuning to this score would turn the test set into another validation
          set.
        </li>
      </ol>
      <pre>
        <code>{`miss = guess − target
MSE = sum(miss²) ÷ n`}</code>
      </pre>
      <p>
        <Term id="mean-squared-error">Mean squared error</Term> averages the
        squared misses over <em>n</em> rides. At 2 km the line predicts 8
        minutes. The training ride took 5, adding 9 to the sum. The validation
        ride took 9, adding just 1.
      </p>
      <h2>Read the gap between errors</h2>
      <ul>
        <li>
          <Term id="underfitting">Underfitting</Term>. A constant 12 minutes
          misses the distance trend, so both errors are large.
        </li>
        <li>
          <Term id="overfitting">Overfitting</Term>. Joining every dot gets
          training loss down to zero. It also copies delays that disappear on
          new rides.
        </li>
        <li>
          <Term id="generalization">Generalization</Term>. The line accepts some
          training error and wins on validation. The distance trend carries
          over.
        </li>
      </ul>
      <p>
        Language models face a similar test. Keeping duplicate passages out of
        the evaluation set helps distinguish predicting fresh text from
        repeating training passages.
      </p>
    </>
  );
}
