# Writer PDF

Follow [Writer’s coding standards](./CODING_STANDARDS.md) for the shared viewer, standalone reader and desktop app. Examples naming Writer directories describe the host app. Use the public package subpaths for cross-module viewer imports.

- Before building anything a person sees, read [the design](./docs/README.md). It says which guide wins and which decisions are still open.
- Write a failing regression test before fixing a bug. Keep components and hooks focused on one responsibility.
- Fix lint and type errors at source. Preserve keyboard access, focus behaviour and accessible labels. Use British English in user-facing text.
- Treat PDF content and filenames as untrusted. Keep desktop file access scoped to the user’s selection.
- Run `npm run lint`, `npm run typecheck` and the relevant tests. Use `npm test` for reader changes and `npm run check:package` for changes to package exports.
- Use Conventional Commits. Release Please manages version changes through release pull requests.
