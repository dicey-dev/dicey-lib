import type { Lesson } from "@/lib/catalog";
import { Body } from "./Body";
import { Deeper } from "./Deeper";

export const lesson: Lesson = {
  slug: "attention",
  title: "How context sharpens meaning",
  minutes: 9,
  Body,
  takeaway:
    "Each position can use the current token and earlier ones. A later clue can resolve an earlier ambiguity.",
  dive: {
    title: "Dot products, scaling, and softmax",
    minutes: 6,
    Body: Deeper,
  },
  practice:
    "Finish “She inspected the spring” with “beside the stream” or “inside the mattress”. When can the model first tell the sentences apart? Which words clarify the meaning?",
  solution:
    "At “spring”, the visible words match. The causal mask hides both endings.\n\nThe sentences first differ at “beside” and “inside”. At “stream” or “mattress”, attention can link the clue back to “spring” and favour water or coiled metal.",
  recall: {
    question:
      "Why hide later tokens during training if the whole sentence is available?",
    explanation:
      "The next token is the answer. Masking it and everything beyond it makes the model predict from the same information it will have when writing.",
  },
  sources: [
    {
      title: "3Blue1Brown — Attention in transformers, visually explained",
      url: "https://www.3blue1brown.com/lessons/attention/",
      note: "See how queries, keys and values work together.",
    },
    {
      title: "Vaswani and colleagues — Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Find the mask before softmax in Figure 2.",
    },
  ],
};
