# Writer PDF review

[PR #1](https://github.com/DopaMindLabs/writer-pdf/pull/1) changed release metadata and the changelog. Its reader snapshot is at `ff3c1f0`. The Storybook branch at `f1c3ca4` includes the later component split from PR #2. It also contains the [Zotero design](./zotero-spec.md). These are different baselines.

## What to fix first

1. **Keep parse failures local to the file.** In `usePdfLoad`, a failed parse used to block the next file from mounting in the same viewer. The new file could only clear the error by parsing successfully, which required mounting. The fix tracks the failed file by identity, matching the gate in `PdfDocumentView`. Preserve the existing byte copy on retry because PDF.js can detach the supplied buffer.
2. **Bound keyboard paging.** The controlled viewer could request page zero or a page beyond the document. The standalone reader clamps those requests, but still clears selection and scrolls. The controller now skips boundary requests. Check the first and last pages with the arrow keys as well as the buttons.
3. **Separate reader commands from panel state.** The top bar story stored every action as an open panel. Bookmarking closed Highlights and left the bookmark unpressed. The panel type now limits what can be open. The story updates Storybook args and keeps the bookmark independent.
4. **Preserve search offsets.** Lowercasing the entire string can change its length. Searching for PDF in “İstanbul PDF” highlighted only “DF”. Match the literal query against the original text and use the returned offsets. This also removes repeated scans of previous matches.

## Next refactors

- **Reader controls.** Keep `ReaderHeader` and `PageControls` as separate layouts until go-to-page and fit-width work in the app. Share page bounds and zoom policy through the reader controller. Confirm the intended maximum first. The app allows 250%, the story allows 300%, and the package's uncontrolled viewport allows 200%. Preserve the public viewport defaults for existing consumers.
- **Annotations.** Move mark creation, persistence, pending state and selection clearing out of `Reader` and `Highlights` into one reader hook. Capture the selection being saved so a delayed write cannot clear a newer selection. Test a delayed save followed by another selection and a failed write followed by retry. Keep IndexedDB updates atomic.
- **Storybook.** Use controlled args for controls that should respond to the Storybook panel. For example, `PageControls.stories.tsx` overrides its callback spies and copies initial args into `Held`. Verify both callback delivery and displayed values. Keep local state for interactions that belong only to a demo.
- **Zotero.** The six groups under Screens → Zotero embed HTML through `ScreenFrame`. The screen tests check rendering and links. They cannot verify access to a library or saving a mark. Start with a read-only paper picker backed by a fake library in Storybook. Keep account identity, attachment IDs and permissions outside the PDF viewer. Before adding writes, test offline edits, account switching and conflicts. The sign-in approach remains an open decision in the spec.
