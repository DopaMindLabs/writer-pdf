# Writer PDF review for the Zotero integration

This review starts at [Writer PDF f4f4a3d](https://github.com/DopaMindLabs/writer-pdf/commit/f4f4a3d0ef6c6052a00dc75901c1d857dc1746ba). [Writer fbb7b26](https://github.com/DopaMindLabs/writer/commit/fbb7b2642590443adbecb7401f86623d1d91990f) pins that version in its manifest and lockfile. Both apps expose Zotero in Settings. Writer also lists Zotero within each space’s library.

## What the repository checks

Writer PDF follows [Writer’s adaptation of the NASA/JPL Power of Ten](../CODING_STANDARDS.md). The earlier release pull request predates the integration.

The [ESLint configuration](../eslint.config.js) now enforces three parameters per production function. It keeps the limits of 60 lines, complexity 12 and nesting depth four. It also checks named components against their TSX filenames, rejects extra components and anonymous default components, and requires callers to handle rejected promises even when they use `void`. Existing test and story exceptions are listed in the standard.

[The component rule](../scripts/component-rule.mjs) recognises named functions, classes and the common React wrappers. Reviewers still need to check responsibilities, effect lifetimes, bounds on loops, data ownership and validation at each boundary. In particular, keep the host’s paper store separate from the encrypted device vault.

## Where to make changes

| Concern | Entry point |
| --- | --- |
| Reader composition, navigation and shortcuts | [Reader](../src/Reader.tsx), [view](../src/reading/useView.ts), [shortcuts](../src/reading/useShortcuts.ts) |
| Selection, save and undo | [Capture](../src/reading/useCapture.ts), [actions](../src/reading/useActions.ts) |
| Preferences, library records and cached PDF metadata | [Preference schema](../src/settings/preferenceSchema.ts), [book schema](../src/bookSchema.ts), [book store](../src/bookStore.ts) |
| Cloud and desktop connections | [Connection](../src/zotero/connection.ts), [session](../src/zotero/createSession.ts) |
| Drafts and synchronisation | [Drafts](../src/zotero/drafts.ts), [sync](../src/zotero/syncPaper.ts), [remote writes](../src/zotero/remoteWrite.ts) |
| Device queue and interrupted saves | [Research store](../src/zotero/researchStore.ts), [recovery](../src/zotero/pendingEdit.ts) |
| Interactive examples | [Zotero settings](../src/stories/shared/ZoteroSettings.stories.tsx), [paper details](../src/stories/shared/PaperDetails.stories.tsx), [PDF viewer](../src/stories/shared/PdfViewer.stories.tsx) |

## Interrupted saves

The host and the encrypted device vault commit independently. Previously a failed queue write could leave the edited title visible until the next sync replaced it with the original title.

For a joint edit the research store first saves the intended operations and the two paper revision fingerprints in the device vault. It then asks the host to replace the expected paper, writes the queue and clears the recovery record. Hosts must reject a conditional write if the paper has changed. A rejected write must leave the stored paper unchanged.

Before editing, displaying pending changes or syncing, the store checks for an interrupted save under the paper lock. If the stored paper matches the original revision, the prior queue stands. If it matches the new revision, the store finishes the queue write. If it matches neither, sync pauses for review. The device must have enough free space to finish the write. The recovery record and queue stay out of backups and host replication. Cross-tab serialisation relies on Web Locks.

[Recovery tests](../tests/zotero.test.mjs) interrupt each step and check the result after reopening. [Reader tests](../tests/storage.spec.ts) cover malformed storage and failed saves. [Storybook interactions](../.storybook/parts.spec.ts) exercise both conflict choices, unavailable queues, disabled edits, disconnection, keyboard navigation and file replacement.

## Updating Writer

The package subpaths are unchanged. The following helpers now group related arguments. Update callers together with the Writer PDF pin.

| Export | Call |
| --- | --- |
| `annotations` | `buildSelectionCapture(rects, pageBox, { quote, page })` |
| `annotations` | `computeStripPosition(capture, pageBox, { width, height })` |
| `zotero` | `createReference(client, { type, fields, key })` |

Writer’s `src/pdf-annotator/core/geometry.test.ts` and `src/pdf-annotator/SelectionStrip.test.tsx` contain six positional calls at the pinned revision. The companion test patch updates them. No migration for existing libraries is included.

## Verification scope

Run `npm run lint`, `npm run typecheck`, `npm run test:core`, `npm test` and `npm run check:package`. Build the examples with `npm run build-storybook` and run the [Storybook tests](../playwright.storybook.config.ts) against the resulting preview.

The browser integration test intercepts the broker, Zotero API and PDF storage endpoints. The interactive examples use synthetic data. Live sign-in needs the [OAuth configuration](./zotero-setup.md). Desktop packaging and the full Writer suite are separate checks.
