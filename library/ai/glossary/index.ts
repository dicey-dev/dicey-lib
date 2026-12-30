import type { TermDefinition } from "@/lib/catalog";
import { SoftmaxBody } from "./softmax";

export const aiGlossary: TermDefinition[] = [
  {
    slug: "softmax",
    term: "Softmax",
    summary:
      "Turns any list of raw scores into positive probabilities that add up to 100%, amplifying higher scores over lower ones.",
    formula: "chance = e^(score / T) / Σ e^(score / T)",
    lessonLabel: "Explore softmax visually",
    Body: SoftmaxBody,
  },
  {
    slug: "logit",
    term: "Logit",
    summary:
      "A raw, unnormalized score a model outputs for a candidate token before softmax turns it into a probability.",
    lessonLabel: "See logits in Softmax",
    lesson: "/library/ai/glossary/softmax",
  },
  {
    slug: "token",
    term: "Token",
    summary:
      "A piece of text—a whole word, part of a word, or punctuation—that a language model reads and predicts as one numbered unit.",
    lesson: "first-principles/tokens",
  },
  {
    slug: "temperature",
    term: "Temperature",
    summary:
      "A dial that divides raw scores before softmax. Low temperature sharpens the top pick; high temperature flattens the odds.",
    formula: "scaled = score / T",
    lesson: "first-principles/tokens",
  },
  {
    slug: "vector",
    term: "Vector",
    summary:
      "An ordered list of numbers you can picture as an arrow from the origin. Models use vectors to represent tokens, clues and directions.",
    lesson: "linear-algebra/vectors",
  },
  {
    slug: "linear-combination",
    term: "Linear combination",
    summary:
      "Scaling a set of vectors and adding them together to blend their directions and sizes.",
    formula: "mix = a × v₁ + b × v₂",
    lesson: "linear-algebra/vectors",
  },
  {
    slug: "embedding",
    term: "Embedding",
    summary:
      "A learned vector for each token ID whose coordinates capture meaning and usage patterns from training text.",
    lesson: "linear-algebra/vectors",
  },
  {
    slug: "dot-product",
    term: "Dot product",
    summary:
      "Multiply matching coordinates of two vectors and add the products. It measures how much two vectors point in the same direction.",
    formula: "q · k = q₁k₁ + q₂k₂ + …",
    lesson: "linear-algebra/dot-products",
  },
  {
    slug: "cosine-similarity",
    term: "Cosine similarity",
    summary:
      "A dot product divided by both vector lengths so it measures angle alignment alone, ignoring arrow length.",
    lesson: "linear-algebra/dot-products",
  },
  {
    slug: "matrix",
    term: "Matrix",
    summary:
      "A grid of numbers whose rows each take a dot product with an input vector, transforming one vector space into another.",
    lesson: "linear-algebra/matrices",
  },
  {
    slug: "weight",
    term: "Weight",
    summary:
      "A tunable number inside a model that scales an input or feature. Training adjusts weights to shrink prediction errors.",
    lesson: "first-principles/training",
  },
  {
    slug: "loss",
    term: "Loss",
    summary:
      "A single number measuring how wrong a model’s predictions are. Lower loss means closer guesses.",
    lesson: "calculus/derivatives",
  },
  {
    slug: "mean-squared-error",
    term: "Mean squared error (MSE)",
    summary:
      "The average of squared prediction misses. Squaring keeps misses positive and penalizes large errors more heavily.",
    formula: "MSE = (1 / n) × Σ (guess − actual)²",
    lesson: "first-principles/training",
  },
  {
    slug: "derivative",
    term: "Derivative",
    summary:
      "The instantaneous slope of a curve at one point, showing how fast an output changes when you nudge its input.",
    lesson: "calculus/derivatives",
  },
  {
    slug: "partial-derivative",
    term: "Partial derivative",
    summary:
      "The slope of loss with respect to one weight while holding every other weight fixed.",
    lesson: "calculus/gradients",
  },
  {
    slug: "gradient",
    term: "Gradient",
    summary:
      "The vector of all partial derivatives, pointing in the steepest uphill direction on the loss surface.",
    lesson: "calculus/gradients",
  },
  {
    slug: "gradient-descent",
    term: "Gradient descent",
    summary:
      "Repeatedly stepping weights in the opposite direction of the gradient to move downhill toward lower loss.",
    lesson: "first-principles/training",
  },
  {
    slug: "learning-rate",
    term: "Learning rate",
    summary:
      "The step-size multiplier in gradient descent. Too small learns slowly; too large overshoots the valley.",
    lesson: "calculus/gradients",
  },
  {
    slug: "chain-rule",
    term: "Chain rule",
    summary:
      "Multiplies local slopes along a sequence of calculations to find how an early input affects the final loss.",
    formula: "dL/dw = (dL/dt) × (dt/dw)",
    lesson: "calculus/chain-rule",
  },
  {
    slug: "feature",
    term: "Feature",
    summary:
      "An input measurement available at prediction time, such as trip distance or weather.",
    lesson: "machine-learning/generalization",
  },
  {
    slug: "target",
    term: "Target",
    summary:
      "The true answer you want a model to predict, used during training to score its guesses.",
    lesson: "machine-learning/generalization",
  },
  {
    slug: "underfitting",
    term: "Underfitting",
    summary:
      "When a model is too simple to capture the real pattern, causing high error on both training and fresh data.",
    lesson: "machine-learning/generalization",
  },
  {
    slug: "overfitting",
    term: "Overfitting",
    summary:
      "When a model memorizes quirks in its training examples so training error drops while error on fresh data rises.",
    lesson: "machine-learning/generalization",
  },
  {
    slug: "generalization",
    term: "Generalization",
    summary:
      "How accurately a trained model predicts on new, unseen examples rather than only the examples it trained on.",
    lesson: "machine-learning/generalization",
  },
  {
    slug: "held-out-set",
    term: "Held-out data",
    summary:
      "Examples kept completely out of training so you can fairly test whether a model generalizes.",
    lesson: "first-principles/training",
  },
  {
    slug: "neuron",
    term: "Neuron",
    summary:
      "A small unit that computes a weighted sum of inputs, adds a bias offset, and passes the result through an activation function.",
    lesson: "machine-learning/activations",
  },
  {
    slug: "activation",
    term: "Activation function",
    summary:
      "A nonlinear bend applied to a neuron’s output so stacked layers can learn curves instead of collapsing into one straight line.",
    lesson: "machine-learning/activations",
  },
  {
    slug: "relu",
    term: "ReLU",
    summary:
      "Rectified linear unit: keeps positive numbers unchanged and sets negative numbers to zero.",
    formula: "ReLU(x) = max(0, x)",
    lesson: "machine-learning/activations",
  },
  {
    slug: "affine",
    term: "Affine map",
    summary:
      "A linear transformation (matrix multiply) plus a constant shift (bias). Stacking affine maps always reduces to a single affine map.",
    lesson: "machine-learning/activations",
  },
  {
    slug: "backpropagation",
    term: "Backpropagation",
    summary:
      "Applying the chain rule from the final loss back through every layer, reusing intermediate slopes to compute all weight gradients in one pass.",
    lesson: "machine-learning/backpropagation",
  },
  {
    slug: "machine-learning",
    term: "Machine learning",
    summary:
      "Fitting a model’s parameters from past examples instead of hand-coding every rule.",
    lesson: "first-principles/systems",
  },
  {
    slug: "pretraining",
    term: "Pretraining",
    summary:
      "Training a language model on massive text corpora to predict the next token, where the text itself provides every target.",
    lesson: "first-principles/tokens",
  },
  {
    slug: "attention",
    term: "Attention",
    summary:
      "A mechanism that lets each token weigh and blend information from other visible tokens based on query–key matches.",
    lesson: "first-principles/attention",
  },
  {
    slug: "causal-mask",
    term: "Causal mask",
    summary:
      "Hides future tokens during attention so each position can only look at itself and earlier tokens.",
    lesson: "first-principles/attention",
  },
  {
    slug: "query",
    term: "Query",
    summary:
      "A token’s learned search vector in attention, describing what kind of context it is looking for.",
    lesson: "first-principles/attention",
  },
  {
    slug: "key",
    term: "Key",
    summary:
      "A token’s learned label vector in attention, scored against queries via dot products to decide relevance.",
    lesson: "first-principles/attention",
  },
  {
    slug: "value",
    term: "Value",
    summary:
      "A token’s learned content vector in attention, blended together using the attention weights.",
    lesson: "first-principles/attention",
  },
  {
    slug: "context-window",
    term: "Context window",
    summary:
      "The maximum span of tokens a model can attend to at once when predicting the next token.",
    lesson: "first-principles/attention",
  },
  {
    slug: "inference",
    term: "Inference",
    summary:
      "Running a trained model to generate outputs while its weights stay frozen.",
    lesson: "first-principles/memory",
  },
  {
    slug: "retrieval",
    term: "Retrieval",
    summary:
      "Fetching relevant external notes or documents at query time and placing them into the prompt context.",
    lesson: "first-principles/memory",
  },
];
