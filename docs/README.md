# Start here

The design of the standalone PDF app, for whoever builds it. This branch, `docs/pdf-app-design`, is the one home for it. If another branch says something different, this one wins.

There is no app code here. Build on another branch, and come back here to check.

## What to read

| Order | Guide | Tells you |
| --- | --- | --- |
| 1 | [Functional spec](./functional-spec.md) | What the app does, screen by screen. Section 8 has a build order |
| 2 | [Design guide](./design-guide.md) | Colours, type, sizes, icons, states, words and access, in numbers |
| 3 | [Zotero functional spec](./zotero-functional-spec.md) | The brief for Zotero in both apps: what must be true |
| 4 | [Zotero spec](./zotero-spec.md) | The same for this app only, screen by screen, with failures and where focus goes |

- **Screens** are in `docs/screens`, 146 of them, as plain HTML. They need `npm ci` once for the fonts.
- **Colours and fonts** as tokens are in `src/ui/tokens.css`.
- `npm run storybook` shows the guides and screens together, with links between them.
- The base for everything is [Writer's design system](https://github.com/DopaMindLabs/writer/blob/develop/docs/design-system.md).

## If two of them disagree

1. The Zotero functional spec wins over the Zotero spec.
2. A screen wins over a guide for looks.
3. A guide wins over a screen for behaviour and access.
4. **Proposed** means nobody has agreed to it. Ask before building something large on it.

## Before building

1. Read section 2 of the functional spec and of the Zotero spec. They list the decisions still open.
2. Look at what is there already, so nothing is made twice:

| Branch | Holds |
| --- | --- |
| [`feat/storybook-pdf-design`](https://github.com/DopaMindLabs/writer-pdf/tree/feat/storybook-pdf-design) | 50 React parts with stories and tests. They match the screens and hold no data |
| [`feat/zotero-integration`](https://github.com/DopaMindLabs/writer-pdf/tree/feat/zotero-integration) | The same parts joined into a first working app: library, reading, search, citing, export, pen, focus, settings and Zotero |
| [`review/pdf`](https://github.com/DopaMindLabs/writer-pdf/tree/review/pdf) | Four fixes to the reader, and a list of what to tidy next |

3. Take one feature at a time. It is done when section 9 of the functional spec says so.

## Where the first app differs from the design

Found by reading the code on `feat/zotero-integration` at `f4f4a3d`, 23 December 2026. This is not a full review.

- **A Zotero PDF is not kept on the device.** It is fetched each time it is opened, so it can't be read offline. The screens say it can, once it has been opened. See the Zotero spec, section 2.
- **Zotero's red, orange and grey highlights turn into Key idea.** The design keeps their own colour and name. See the Zotero spec, 6.2.

## Changing the design

Change the screens, the guides and the drawings together, on this branch. The drawings are in the design "PDF app · Reading". `npm run test:storybook` fails if a screen is missing from the specs or a link is dead.
