# Dicey Library

A living book of visual, interactive lessons. Each subject holds a sequence of modules. Each module teaches a skill through prediction, exploration, practice and recall.

The catalog starts empty. Lesson creation happens in Git through the [create-lesson skill](.agents/skills/create-lesson/SKILL.md). The website is for readers.

## Run locally

Use Node.js 22.13 or newer with pnpm 12.24.0. The project pins the Node 22 line for CI.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). A fresh clone works in guest mode without credentials. Use `/` to search the catalog by subject, module or lesson.

## Sign-in and progress

For sign-in, set both variables shown in [.env.example](.env.example) for Clerk in a local `.env.local` before starting or building Next.js. Get the development keys from the existing application's [Clerk dashboard](https://dashboard.clerk.com/). A separate fork can use its own development app. Under **SSO connections**, enable [GitHub](https://clerk.com/docs/guides/configure/auth-strategies/social-connections/github) and [Google](https://clerk.com/docs/guides/configure/auth-strategies/social-connections/google) for all users.

- Anyone can read, use interactive visuals and practice. Guests keep bookmarks and completion history in this browser. Clearing site data removes them.
- Sign in before studying to save new activity across devices. Guest data stays separate so another reader on a shared device cannot accidentally import it. Reload to pick up changes from another device.
- The server stores the Clerk user ID, lesson path, bookmark status and study timestamps in SQLite. Text entered for recall stays in the page and disappears on navigation. A lesson counts as complete when the reader marks it complete.
- The Progress page offers a recall prompt two days after completion and seven days after each review. These are initial scheduling choices. Milestones track completed lessons.

## Authoring and revision

Ask the project agent to “use $create-lesson to plan a module on …” and describe what you want to be able to do. It first asks about your goal and gives a few short diagnostic questions. It then proposes a path, suggests adjacent topics and researches sources. Bring back questions and examples of where a lesson lost you so future revisions address the gap.

The URL mirrors the folders. The example below shows the convention for future content.

```text
library/
  index.ts                           ordered shelf
  <subject>/
    index.ts                         subject summary and modules
    <module>/
      index.ts                       module goal and ordered lessons
      <lesson>/
        index.ts                     practice, recall, sources and metadata
        Body.tsx                     explanation and interactive visual
```

The [catalog types](src/lib/catalog.ts) and [authoring example](.agents/skills/create-lesson/reference.md) define the contract. Keep slugs stable because they identify progress records. The [reader](src/app/library/%5B...path%5D/page.tsx) provides the surrounding navigation and practice controls.

The design draws on the [IES practice guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1/Published) for retrieval, spaced practice and worked examples. [Noetel and colleagues’ review of multimedia design](https://doi.org/10.3102/00346543211052329) informs the use of adjacent explanations, visual cues and short learner-controlled sections.

## Development

Built with Next.js App Router, TypeScript, Tailwind CSS, Clerk, and Node’s built-in SQLite driver. Node 22 prints an experimental warning for SQLite.

```sh
pnpm check
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The first command runs ESLint, type checking and unit tests. The last command starts the built app on port 3180 for desktop and mobile Chromium tests. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chrome binary. Format edits with `pnpm exec prettier --write <files>`.

Checks run locally. The [GitHub Actions template](.github/ci.yml.example) is inactive. To enable CI later, move it to `.github/workflows/ci.yml` and push with a credential that can manage workflows.

## Before a public release

This repository is private. There is no public deployment or redistribution license yet. Decide licenses for code and teaching material, review source and asset permissions, and remove personal details before opening the repository. The empty-shelf fox is an AI-generated illustration. Newsreader and DM Sans are bundled via Fontsource.

For hosting, run `pnpm build` and `pnpm start` on a single Node server with a persistent, writable volume for `DICEY_DATABASE` (default `.data/progress.sqlite`). Back up this volume. Use a shared database before scaling to multiple servers or ephemeral functions. Configure a Clerk production instance, its OAuth credentials, domain and redirect settings. Plan account data export and deletion before accepting public accounts.
