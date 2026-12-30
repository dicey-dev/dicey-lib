import assert from "node:assert/strict";
import test from "node:test";
import {
  alignment,
  combine,
  dot,
  transform,
} from "../library/ai/linear-algebra/model";
import { bowl, derivative, loss, trip } from "../library/ai/calculus/model";
import {
  fits,
  mse,
  testRides,
  training,
  validation,
} from "../library/ai/machine-learning/generalization/model";
import { delay } from "../library/ai/machine-learning/activations/model";
import {
  backward,
  forward,
  start,
  update,
} from "../library/ai/machine-learning/backpropagation/model";
import {
  attention,
  BANK,
  riverShare,
  scores,
  sentence,
} from "../library/ai/first-principles/attention/model";
import {
  choices,
  END,
  sample,
  table,
  write,
} from "../library/ai/first-principles/tokens/model";
import {
  answer,
  initialWeight,
  probability,
  train as trainMemory,
} from "../library/ai/first-principles/memory/model";
import {
  gradient,
  heldOutTrip,
  meanSquaredError,
  START_WEIGHT,
  train,
} from "../library/ai/first-principles/training/model";
import { computeSoftmax } from "../library/ai/glossary/softmax-model";

const near = (a: number, b: number, tolerance = 1e-6) =>
  assert.ok(Math.abs(a - b) < tolerance, `${a} is not close to ${b}`);

test("training follows the real error slope to the best weight", () => {
  const h = 1e-4;
  near(
    gradient(2),
    (meanSquaredError(2 + h) - meanSquaredError(2 - h)) / (2 * h),
  );
  assert.ok(
    meanSquaredError(train(START_WEIGHT)) < meanSquaredError(START_WEIGHT),
  );
  near(train(START_WEIGHT, 60), 217 / 55);
  near(train(6, 60), 217 / 55);
});

test("training also improves the held-out trip", () => {
  assert.ok(
    meanSquaredError(train(START_WEIGHT, 10), [heldOutTrip]) <
      meanSquaredError(START_WEIGHT, [heldOutTrip]),
  );
});

test("every reachable token has valid odds at any temperature", () => {
  for (const [token, row] of Object.entries(table)) {
    near(
      Object.values(row).reduce((a, b) => a + b, 0),
      1,
    );
    for (const next of Object.keys(row)) assert.ok(next === END || table[next]);
    for (const temperature of [0.2, 1, 2])
      near(
        choices(token, temperature).reduce((a, c) => a + c.probability, 0),
        1,
      );
  }
  const leader = (t: number) => choices("The", t)[0].probability;
  assert.ok(leader(0.2) > leader(1) && leader(1) > leader(2));
});

test("sampling respects probability boundaries and finishes", () => {
  const options = choices("The");
  assert.equal(sample(options, 0), " robot");
  assert.equal(sample(options, 0.6), " baker");
  assert.equal(sample(options, 0.9999), " otter");
  assert.equal(write(1, () => 0).join(""), "The robot unlocked the door.");
});

test("a later ending cannot change attention at bank", () => {
  const river = sentence("river");
  const money = sentence("money");
  assert.notDeepEqual(scores(river, BANK), scores(money, BANK));
  for (let i = 0; i <= BANK + 1; i++)
    assert.deepEqual(attention(river, i), attention(money, i));
  assert.equal(riverShare(river, BANK), 0.5);
  assert.equal(riverShare(money, BANK), 0.5);
});

test("later positions combine the cue with bank and never look ahead", () => {
  for (const ending of ["river", "money"] as const) {
    const tokens = sentence(ending);
    tokens.forEach((_, focus) => {
      const weights = attention(tokens, focus);
      near(
        weights.reduce<number>((a, w) => a + (w ?? 0), 0),
        1,
      );
      weights.forEach((w, i) => assert.equal(w === null, i > focus));
    });
    const share = riverShare(tokens, BANK + 2)!;
    assert.ok(ending === "river" ? share > 0.7 : share < 0.3);
  }
  assert.equal(riverShare(sentence("river"), 0), null);
  assert.equal(riverShare(sentence("river"), BANK + 1), 0.5);
});

test("memory model separates temporary context, retrieval, and weight updates", () => {
  assert.deepEqual(answer(initialWeight, false, false), {
    source: "Learned preference",
    time: "6 pm",
  });
  assert.deepEqual(answer(initialWeight, true, false), {
    source: "Chat correction",
    time: "8 pm",
  });
  assert.deepEqual(answer(initialWeight, false, true), {
    source: "Saved note",
    time: "8 pm",
  });
  const afterTwoSteps = trainMemory(trainMemory(initialWeight));
  assert.ok(probability(afterTwoSteps) > 0.5);
  assert.deepEqual(answer(afterTwoSteps, false, false), {
    source: "Learned preference",
    time: "8 pm",
  });
});

test("vector addition, cancellation and matrix rows preserve the worked examples", () => {
  assert.deepEqual(combine(0.5, [2, 1], 0.5, [1, 2]), [1.5, 1.5]);
  assert.deepEqual(combine(1, [2, 1], -1, [2, 1]), [0, 0]);
  assert.equal(dot([2, 1], [1, -2]), 0);
  assert.deepEqual(
    transform(
      [
        [1, 1],
        [0, 1],
      ],
      [2, 1],
    ),
    [3, 1],
  );
  for (const x of [1, 2]) {
    assert.deepEqual(
      transform(
        [
          [1, 1],
          [0, 0],
        ],
        [x, 3 - x],
      ),
      [3, 0],
    );
  }
});

test("key length scales the dot product while cosine only follows the angle", () => {
  for (const angle of [0, 45, 90, 135, 180]) {
    const short = alignment(angle, 1);
    const long = alignment(angle, 3);
    near(short.cosine, Math.cos((angle * Math.PI) / 180));
    near(long.cosine, short.cosine);
    near(long.score, 3 * short.score);
  }
  near(alignment(90, 2).score, 0);
});

function difference(f: (x: number) => number, x: number) {
  const h = 1e-5;
  return (f(x + h) - f(x - h)) / (2 * h);
}

test("local slopes agree with small changes in loss and chained predictions", () => {
  for (const weight of [1, 2, 4, 5]) {
    near(derivative(weight), difference(loss, weight));
    for (const km of [1, 2, 3]) {
      near(
        trip(weight, km).perWeight,
        difference((w) => trip(w, km).loss, weight),
      );
    }
  }
  near(trip(3.1, 2).loss - trip(3, 2).loss, -0.76);
  near(trip(4.1, 2).loss, 0.04);
});

test("the contour step follows both partials and stops at the minimum", () => {
  for (let a = 1; a <= 7; a += 0.25) {
    for (let b = 0; b <= 4; b += 0.25) {
      const point = bowl(a, b);
      near(
        point.da,
        difference((x) => bowl(x, b).loss, a),
      );
      near(
        point.db,
        difference((y) => bowl(a, y).loss, b),
      );
      const next = bowl(point.nextA, point.nextB);
      if (a === 4 && b === 2) assert.deepEqual(next, point);
      else assert.ok(next.loss < point.loss);
    }
  }
});

test("interpolation wins on training rides and loses on validation", () => {
  const exact = fits["Join the dots"];
  assert.equal(mse(exact, training), 0);
  assert.deepEqual(fits.Line, [4, 8, 12, 16, 20]);
  assert.ok(mse(fits.Line, training) < mse(fits.Constant, training));
  assert.ok(mse(fits.Line, validation) < mse(exact, validation));
  assert.ok(mse(fits.Line, validation) < mse(fits.Constant, validation));
  assert.equal(mse(fits.Line, testRides), 1);
});

test("a ReLU changes only the negative side of the hidden input", () => {
  for (let x = 0; x <= 5; x += 0.5) {
    assert.equal(delay(x, 2, false).minutes, 2 * x);
    assert.equal(delay(x, 2, true).minutes, Math.max(4, 2 * x));
  }
  assert.equal(delay(2, 3, true).hidden, 0);
});

test("backpropagation uses the same forward pass for both weight gradients", () => {
  for (const weights of [
    start,
    { a: 2, b: 1 },
    { a: -1, b: 2 },
    update(start),
  ]) {
    const { da, db } = backward(weights);
    near(
      da,
      difference((a) => forward({ ...weights, a }).loss, weights.a),
    );
    near(
      db,
      difference((b) => forward({ ...weights, b }).loss, weights.b),
    );
  }
  assert.deepEqual(update(start), { a: 1.4, b: 2.2 });
  near(forward(update(start)).loss, 0.0256);
  assert.deepEqual(update({ a: -1, b: 2 }), { a: -1, b: 2 });
});

test("softmax maps positive and negative logits into probabilities summing to 1", () => {
  const base = computeSoftmax([2.0, 1.5, 1.1], 1);
  near(
    base.probs.reduce((a, b) => a + b, 0),
    1,
  );
  near(base.probs[0], 0.4969, 1e-3);
  near(base.probs[1], 0.3013, 1e-3);
  near(base.probs[2], 0.2019, 1e-3);

  const neg = computeSoftmax([-1.0, -1.5, -2.5], 1);
  assert.ok(neg.probs.every((p) => p > 0 && p < 1));
  near(
    neg.probs.reduce((a, b) => a + b, 0),
    1,
  );

  const sharp = computeSoftmax([2.0, 1.5, 1.1], 0.5);
  const flat = computeSoftmax([2.0, 1.5, 1.1], 2.5);
  assert.ok(sharp.probs[0] > base.probs[0] && base.probs[0] > flat.probs[0]);
});
