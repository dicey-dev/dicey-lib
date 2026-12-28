# Working on Dicey Library

Use the [create-lesson skill](.agents/skills/create-lesson/SKILL.md) to plan, author or revise lessons. Start new topics with a learner conversation. Keep private diagnostics and personal feedback out of committed content. The reader has no content creation UI.

Keep the registry and subject folders in sync. Preserve progress keys when editing content. Leave the repository private and deployment off until the owner explicitly requests a change.

Use npm and the committed lockfile. Run `npm run check` and `npm run build` for code changes. Run `npm run test:e2e` after a build when changing reader behavior. Keep credentials, local databases and generated test output out of Git.
