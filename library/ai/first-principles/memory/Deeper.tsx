"use client";
import { useState } from "react";

const cases = [
  ["Today's hours say 8 pm", "8 pm", "The reply matches today’s notice."],
  [
    "An old menu says 6 pm",
    "6 pm",
    "The model followed an old menu. Check which documents search ranks first.",
  ],
  [
    "Today's hours say 8 pm",
    "6 pm",
    "The model ignored today’s notice. Check for conflicting instructions.",
  ],
  [
    "No hours found",
    "8 pm",
    "The guess is correct but has no supporting evidence. A safer reply is “I can’t verify today’s hours.”",
  ],
];
export function Deeper() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  return (
    <>
      <p>
        The café closes at 8 pm. The assistant should answer only when it has
        today’s notice.
      </p>
      <p className="prediction">
        <strong>Predict first</strong>Can a reply of “8 pm” still fail the test?
      </p>
      <section
        className="ai-lab grid gap-4"
        aria-label="Diagnose a retrieval system"
      >
        <div className="lab-controls">
          {cases.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-pressed={i === n}
              onClick={() => {
                setI(n);
                setShow(false);
              }}
            >
              Run {n + 1}
            </button>
          ))}
        </div>
        <div className="lab-chart grid gap-2" aria-live="polite">
          <strong>Retrieved text</strong>
          <span>{cases[i][0]}</span>
          <strong>Reply</strong>
          <span>{cases[i][1]}</span>
        </div>
        <div>Is the reply accurate? Does the evidence support it?</div>
        <div className="lab-controls">
          <button
            type="button"
            aria-expanded={show}
            onClick={() => setShow(!show)}
          >
            {show ? "Hide diagnosis" : "Check diagnosis"}
          </button>
        </div>
        {show && <div className="lab-output">{cases[i][2]}</div>}
      </section>

      <h2>Score three things separately</h2>
      <ul>
        <li>
          <strong>Retrieval.</strong> Did the app find today’s notice?
        </li>
        <li>
          <strong>Support.</strong> Does the reply match the supplied evidence?
        </li>
        <li>
          <strong>Accuracy.</strong> Is the closing time right?
        </li>
      </ul>
      <p>
        Run 2 follows an old notice and gets the hour wrong. Run 4 guesses
        correctly without evidence.
      </p>
      <h2>Isolate the failure</h2>
      <ol>
        <li>
          Keep the question and model fixed. Record the retrieved text and
          reply.
        </li>
        <li>Supply today’s notice directly. Ask again several times.</li>
        <li>
          If that fixes the answer, check retrieval. If errors persist, check
          the instructions and how the model uses the notice.
        </li>
      </ol>
      <p>
        Use{" "}
        <a href="https://hamel.dev/blog/posts/evals/">
          Hamel Husain’s evaluation guide
        </a>{" "}
        to turn these cases into repeatable tests.
      </p>
    </>
  );
}
