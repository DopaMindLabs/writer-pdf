# Start here

The design of the standalone PDF app, and the React parts that follow it.

## What to read

| Order | Guide | Tells you |
| --- | --- | --- |
| 1 | [Functional spec](./functional-spec.md) | What the app does, screen by screen. Section 8 has a build order |
| 2 | [Design guide](./design-guide.md) | Colours, type, sizes, icons, states, words and access, in numbers |
| 3 | [Zotero functional spec](./zotero-functional-spec.md) | The brief for Zotero in both apps: what must be true |
| 4 | [Zotero spec](./zotero-spec.md) | The same for this app only, screen by screen, with failures and where focus goes |

- **Screens** are in `docs/screens`, 146 of them, as plain HTML. They need `npm ci` once for the fonts.
- **Parts** are in `src/ui`, `src/shelf`, `src/reading`, `src/settings` and `src/zotero-ui`, each with stories.
- **Colours, type and icons** come from [Writer UI](https://github.com/DopaMindLabs/writer-ui). What this app adds is in `src/ui/tokens.scss` and `src/ui/type.css`.
- `npm run storybook` shows the guides, the screens and the parts together, with links between them.
- The base for everything is [Writer's design system](https://github.com/DopaMindLabs/writer/blob/develop/docs/design-system.md).

## If two of them disagree

1. The Zotero functional spec wins over the Zotero spec.
2. A screen wins over a guide for looks.
3. A guide wins over a screen for behaviour and access.
4. **Proposed** means nobody has agreed to it. Ask before building something large on it.

## Before building

1. Read section 2 of the functional spec and of the Zotero spec. They list the decisions still open.
2. Look for the part in Storybook. If it is there, use it.
3. Take one feature at a time. It is done when section 9 of the functional spec says so.

## Changing the design

Change the screens, the guides and the parts together. `npm run test:storybook` fails if a screen is missing from the specs or a link is dead.
