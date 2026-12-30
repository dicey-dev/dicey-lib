---
name: create-lesson
description: Plan, research, write and revise interactive lessons and modules for Dicey Library. Use for learner conversations, lesson copy, visuals, practice, recall and catalog entries.
---

# Create a Dicey Library lesson

## Start with the learner

For a **new topic**, ask one short round of questions and wait for answers before outlining or coding. Use what the learner has already shared.

- Ask what they want to understand or build and how deep to go.
- Try two or three concrete prompts to uncover prior knowledge. Ask for a prediction, a quick decision or a one-sentence explanation.
- Suggest useful adjacent topics. Propose one module goal, ordered lessons, rough minutes and a central visual for each lesson. Invite adjustments. If the learner requested the full module and the goal is clear, proceed after the diagnostic.

For a **revision**, start from the feedback. Ask only about gaps that affect the change. Keep diagnostics, personal history and private feedback out of committed content.

## Ground the lesson

Verify each HTTPS link and check that the source supports the specific claim. Prefer primary papers, open textbooks, university courses and trusted technical guides. Write original prose and visuals. Check reuse rights, record permissions, attribute quotes and link to material you cannot redistribute.

Use the [What Works Clearinghouse study guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1/Published) and [Multimedia Design for Learning](https://doi.org/10.3102/00346543211052329) to guide worked examples, retrieval and visual cues.

## Write for a phone screen

Give each lesson one idea the learner can test. Write like a teacher beside them. Use concrete verbs, familiar words and short paragraphs with one point each. Cut greetings, previews, repeated conclusions and filler. Avoid colons, semicolons and contrastive clichés in prose.

1. **Open with a situation.** Use one or two sentences to put a specific decision, number or puzzle in front of the learner. Introduce notation after the intuition.
2. **Ask for one prediction.** Put a `<p className="prediction">` with `<strong>Predict first</strong>` before the interactive visual. Name the change to try and the result to predict. Let the learner guess before revealing the answer.
3. **Make the change visible.** Give the learner a focused control or sequence to explore. Put short labels, units and feedback beside what changes. Use a compact visual legend with matching marks instead of prose fine print explaining colors. Let them retry and test an edge case.
4. **Explain the result.** Use a descriptive `<h2>` and work through the same example. Show why a tempting guess can fail. Use an ordered list for steps and bullets for alternatives or parts. Bold the key term or short lead-in so scanning reveals the logic.
5. **Mark jargon inline instead of detouring.** Wrap domain jargon on its first meaningful appearance in `<Term id="...">` (registered in the subject's `glossary`) so learners can hover on desktop or tap on mobile for a crisp 1–2 sentence meaning and optional formula. Do not bloat a lesson with a side section to explain a supporting term. Link each term to the lesson that teaches it visually—or give recurring standalone concepts (like *softmax*) their own interactive visual glossary page (`Body`) at `/library/<subject>/glossary/<slug>`. Keep plain English words and non-jargon lead-ins as regular text or `<strong>`.
6. **Separate optional depth.** Keep essential reasoning in the main lesson. Use a disclosure for a small edge case or a deep dive for a longer derivation or experiment.

Keep subject summaries and module goals concrete. Lead each optional roadmap item with a project and a useful next action.

## Write the reader fields

Use plain text for prompts, answers and notes. The reader supplies headings, disclosures and completion controls.

- **`takeaway`** (optional) gives the central rule in one memorable sentence under “In brief”.
- **`practice`** asks the learner to apply the rule in a fresh situation. Give just enough information to solve it. Label any required work and build later exercises on earlier lessons.
- **`solution`** (optional) opens under “Compare your reasoning”. Show the decisive steps and why they work. Use `\n` between calculation lines and `\n\n` between short paragraphs. Give every exercise a way to check the answer.
- **`recall.question`** asks one how or why question that works on its own during spaced review. Keep `recall.explanation` self-contained and aim for one clear sentence.
- **`sources[].note`** names what to examine or try in one short sentence. Point to a useful figure, section or control.
- **`dive`** (optional) is a separate page with a title, minutes and body component. Include a `takeaway` so the reader displays its “Go deeper” link. Apply the same writing style there.

## Integrate and verify

Read [reference.md](reference.md) for the component pattern, catalog rules and registry example. Keep folders and ordered registries in sync. Preserve subject, module and lesson slugs because they form the progress key. The reader has no authoring UI.

- Skim the headings and bold phrases on a narrow screen. Can you reconstruct the idea? Read the prediction, worked example, practice and recall together. Fix any mismatch.
- Test controls with keyboard and mouse, check contrast in both themes and open term popovers, solutions and deep dives at mobile widths.
- Run `pnpm check` and `pnpm build` for code changes. Run `pnpm test:e2e` after the build when reader behavior changes.
- After the learner tries the lesson, invite feedback on what clicked and where the explanation or visual still feels unclear.
