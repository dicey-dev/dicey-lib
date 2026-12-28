---
name: create-lesson
description: Design, research, author, and revise interactive visual lessons and modules for Dicey Library after probing the learner's goals and prior knowledge.
---

# Create a Dicey Library lesson

Dicey Library is a personal living book of visual, interactive lessons that will eventually open up to the public. Every lesson is designed, written, and refined through this skill in conversation with the learner, directly inside the repository.

## 1. Probe the learner first

For a new topic, ask a short round of questions and wait for the answers before drafting an outline or writing code. Use what the learner has already shared. For a revision, start from their feedback and ask only about gaps that affect the change.

- **Clarify the goal.** Ask what they want to understand, build, or connect, and how deep they want to go on this pass.
- **Run practical diagnostics.** Give two or three short, concrete prompts that reveal what already feels intuitive and where gaps live. A quick prediction, a tiny real-world case, or a one-sentence explanation gives you a clear read on their current mental model.
- **Map useful territory.** Suggest high-value subtopics and adjacent paths connected to their request so they can see what pairs well with the core idea.
- **Agree on a full module plan.** Propose a tailored subject and module with one clear module goal, an ordered sequence of lessons, rough minute estimates, and the central visual or mental model each lesson builds. Give the learner a chance to refine the plan. If they already asked for the whole module and the goals are clear, proceed after the diagnostic.

## 2. Research and verify sources

Ground each module in dependable material, including open textbooks, university lecture series, respected technical blogs, and primary papers.

- **Check every link.** Verify that each URL loads cleanly over HTTPS and directly supports the ideas in the lesson.
- **Protect future open-source release.** Check licenses and usage rights before borrowing anything. Write original prose, build original interactive visuals, keep any brief quotation attributed, and attach an honest note to each source explaining what the reader gets by visiting it.

## 3. Design for real understanding

Anchor every lesson in findings from the What Works Clearinghouse guide [Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1/Published) and Noetel and colleagues' review [Multimedia Design for Learning](https://doi.org/10.3102/00346543211052329).

- **Build intuition first.** Open with a vivid concrete situation so the learner feels why the concept matters before meeting formal notation or general rules.
- **Lead with prediction.** Ask the learner to commit to a guess before showing how a system behaves. Checking a prediction sharpens attention and makes surprises memorable.
- **Pair manipulable visuals with adjacent explanations.** Give each lesson a focused interactive visual in `Body.tsx` that lets the learner vary parameters, step through states, and test edge cases at their own pace. Place brief explanations right beside the control or element they illuminate, signal what changed, and cut decorative noise.
- **Give feedback.** Explain why a common wrong prediction is plausible. Let the learner revise it, and provide a way to check each exercise, such as a worked solution under a disclosure. Label any work needed before moving on.
- **Interleave worked examples with practice and homework.** Walk through one concrete example clearly, then set up a fresh transfer problem in `practice` so the learner applies the idea away from the screen. Across a module, weave small take-home exercises that build on earlier lessons.
- **Close with spaced retrieval.** Write `recall.question` as a genuine from-memory prompt focused on how or why an idea works, paired with a self-contained `recall.explanation`. Dicey Library automatically brings completed lessons back on the Progress page two days later and weekly after that.
- **Invite feedback and revise.** Treat the book as living material. After the learner finishes a lesson, ask what clicked, where a visual felt unclear, and what still feels shaky. Revise prose, tune controls, or add a bridging lesson so the shelf improves over time.

## 4. Follow the library structure

Dicey Library uses an explicit, ordered TypeScript registry with no authoring UI. The order of arrays in `library/index.ts`, subject files, and module files sets the exact reading order on the shelf.

- **Directory layout.** Place each lesson in `library/<subject>/<module>/<lesson>/` with `Body.tsx` for the lesson body component and `index.ts` exporting the `Lesson` object.
- **Module and subject registries.** Assemble ordered lessons in `library/<subject>/<module>/index.ts`, assemble ordered modules in `library/<subject>/index.ts`, and register reviewed subjects in `library/index.ts`.
- **Catalog contract.** Match every rule enforced in `src/lib/catalog.ts`. Every slug uses unique lowercase kebab-case within its level. Every subject has at least one module and every module has at least one lesson. Every lesson provides a non-empty `title`, a positive integer `minutes`, a `Body` component, non-empty `practice`, non-empty `recall.question` and `recall.explanation`, and at least one HTTPS entry in `sources` with a non-empty `title` and `note`.
- **Keep progress intact.** Directory names match slugs. The subject, module and lesson slugs form the progress key. Preserve it during edits or plan a migration. Never include private answers or the learner’s personal history in the public lesson.
- **Reader boundaries.** The lesson route renders the page `<h1>`, `Try it yourself`, `From memory`, `Further reading`, and completion controls around `<lesson.Body />`. Start headings inside `Body.tsx` at `<h2>`, and place `"use client"` at the top of `Body.tsx` or any interactive component it imports when using React state or event handlers.
- **Technical example.** Read [reference.md](reference.md) for a complete, minimal file tree and code template matching `src/lib/catalog.ts` and `library/index.ts`.

## 5. Keep the voice warm and clear

Write like a thoughtful teacher sitting beside the learner. Keep sentences direct, concrete, and concise. Say plainly what happens and why it matters, trim filler, and keep prose flowing smoothly without semicolons, colons, or contrastive clichés.

## 6. Run quality checks before finishing

Verify both the code and the learning experience before handing a lesson back to the learner.

- **Run project checks.** Execute `npm run check` and `npm run build` so linting, typechecking, unit tests, and catalog validation all pass.
- **Verify links and rights.** Confirm every source URL resolves over HTTPS. Record attribution and permissions for any reused material. Link to resources that do not allow redistribution.
- **Check interactivity and accessibility.** Operate every control with both keyboard and mouse, verify contrast in light and dark mode, and test narrow mobile widths.
- **Read as a learner.** Walk through the lesson from start to finish and confirm that every prediction, visual cue, worked example, practice prompt, and recall check reinforces the same core intuition.
