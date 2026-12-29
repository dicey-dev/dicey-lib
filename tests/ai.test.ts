import assert from "node:assert/strict";
import test from "node:test";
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
