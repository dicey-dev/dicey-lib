"use client";
import { useState } from "react";
import { Term } from "@/components/term";

export function Deeper() {
  const [x, setX] = useState(1);
  const [y, setY] = useState(0);
  const scoreA = x / Math.sqrt(2),
    scoreB = y / Math.sqrt(2);
  const a = 100 / (1 + Math.exp(scoreB - scoreA));
  return (
    <>
      <p>
        Picture two keys as arrows. Key A points right [1, 0]. Key B points up
        [0, 1]. The query starts by pointing right.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>How will the two keys share attention when
        the query points halfway between them?
      </p>
      <section
        className="ai-lab grid gap-4"
        aria-label="Two-dimensional query and keys"
      >
        <svg
          viewBox="-145 -125 290 250"
          className="lab-chart w-full max-w-[380px] mx-auto"
          role="img"
          aria-label={`Query [${x}, ${y}]. Key A points right and B points up.`}
        >
          {[-2, -1, 0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M-98 ${i * 44}H98 M${i * 44} -98V98`}
              stroke={i === 0 ? "var(--muted)" : "var(--border)"}
            />
          ))}
          <g strokeWidth="5" fill="none">
            <path d="M0 0H44 M34 -7L44 0L34 7" stroke="var(--lab-blue)" />
            <path d="M0 0V-44 M-7 -34L0 -44L7 -34" stroke="var(--lab-green)" />
            <path
              d={`M0 0L${44 * x} ${-44 * y}`}
              stroke="var(--accent)"
              strokeDasharray="6 4"
            />
          </g>
          <circle cx={44 * x} cy={-44 * y} r="6" fill="var(--accent)" />
          <text x="106" y="6" fill="var(--lab-blue)" fontWeight="bold">
            A
          </text>
          <text x="-6" y="-104" fill="var(--lab-green)" fontWeight="bold">
            B
          </text>
        </svg>
        <ul className="lab-legend" aria-label="Vector diagram key">
          <li>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <line
                x1="1"
                y1="7"
                x2="13"
                y2="7"
                stroke="var(--accent)"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
              <circle cx="15" cy="7" r="3.5" fill="var(--accent)" />
            </svg>
            Query
          </li>
          <li>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <path
                d="M1 7H17M12 3l5 4-5 4"
                fill="none"
                stroke="var(--lab-blue)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Key A
          </li>
          <li>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <path
                d="M1 7H17M12 3l5 4-5 4"
                fill="none"
                stroke="var(--lab-green)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Key B
          </li>
        </ul>
        <label className="font-semibold">
          Horizontal · {x}
          <input
            type="range"
            min="-2"
            max="2"
            step="0.25"
            value={x}
            onChange={(e) => setX(+e.target.value)}
            className="mt-2 block w-full"
          />
        </label>
        <label className="font-semibold">
          Vertical · {y}
          <input
            type="range"
            min="-2"
            max="2"
            step="0.25"
            value={y}
            onChange={(e) => setY(+e.target.value)}
            className="mt-2 block w-full"
          />
        </label>
        <div className="lab-controls">
          <button
            type="button"
            onClick={() => {
              setX(1);
              setY(1);
            }}
          >
            Halfway
          </button>
          <button
            type="button"
            onClick={() => {
              setX(1);
              setY(0);
            }}
          >
            Reset
          </button>
        </div>
        <div role="status" className="grid gap-1 text-sm">
          <span>
            A · score {scoreA.toFixed(2)} · {Math.round(a)}% of the blend
          </span>
          <span>
            B · score {scoreB.toFixed(2)} · {100 - Math.round(a)}% of the blend
          </span>
          <div className="bg-[var(--lab-green)] overflow-hidden rounded h-4">
            <div
              className="bg-[var(--lab-blue)] h-full"
              style={{ width: a + "%" }}
            />
          </div>
        </div>
      </section>

      <h2>Why the weights split evenly</h2>
      <p>
        At [1, 1], the query matches both keys equally. Each gets 50%. Choose{" "}
        <strong>Reset</strong> to work through the uneven split at [1, 0].
      </p>
      <ol>
        <li>
          <Term id="dot-product">Dot product</Term>. Multiply matching
          coordinates and add. A scores 1 × 1 + 0 × 0 = 1. B scores 0.
        </li>
        <li>
          <strong>Scale.</strong> Divide by √2 because each key has two
          coordinates. This gives 0.71 and 0. Scaling keeps scores manageable as
          keys get larger.
        </li>
        <li>
          <Term id="softmax">Softmax</Term>. Raise <em>e</em> to each score to
          get about 2.03 and 1. Divide each by their sum to get 67% and 33%.
        </li>
        <li>
          <strong>Blend.</strong> Add 67% of A’s{" "}
          <Term id="value">value</Term> vector to 33% of B’s.
        </li>
      </ol>
      <details>
        <summary>What if both scores are negative?</summary>
        <p>
          Set both sliders to −2. Equal scores still get equal shares, so each
          key gets half.
        </p>
      </details>
      <p>
        See{" "}
        <a href="https://www.3blue1brown.com/lessons/dot-products/">
          the geometry of dot products
        </a>{" "}
        or find this calculation in{" "}
        <a href="https://arxiv.org/abs/1706.03762">
          section 3.2.1 of the transformer paper
        </a>
        .
      </p>
    </>
  );
}
