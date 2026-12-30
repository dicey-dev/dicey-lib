import { Term } from "@/components/term";
import { Experiment } from "./Experiment";

export function Body() {
  return (
    <>
      <p>
        “Your coffee will arrive in about 12 minutes.” Where did the assistant
        get that number?
      </p>
      <p className="prediction">
        <strong>Predict first</strong>
        Which changes the estimate, closing the bridge or asking for a shorter
        reply?
      </p>

      <section className="ai-lab" aria-label="Bike courier ETA assistant lab">
        <Experiment />
      </section>

      <h2>Follow the number</h2>
      <ol>
        <li>
          <strong>Search finds a route.</strong> Closing the bridge changes the
          shortest open route from 3 km to 5 km.
        </li>
        <li>
          <strong>A predictor estimates time.</strong> At 4 minutes per
          kilometre, 5 km takes 20 minutes. Learning that rate from past rides
          is an example of <Term id="machine-learning">machine learning</Term>.
        </li>
        <li>
          <strong>A language model writes the reply.</strong> Asking for fewer
          words leaves the 20-minute estimate intact.
        </li>
      </ol>

      <h2>What if the estimate is wrong?</h2>
      <p>
        Check the route first. If the map still shows an open bridge, even a
        perfect travel-time predictor will use the wrong distance.
      </p>
    </>
  );
}
