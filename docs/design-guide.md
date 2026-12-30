# Design guide

How the standalone PDF app looks and behaves, in numbers you can build from. What each feature does is in the [functional spec](./functional-spec.md) and the [Zotero spec](./zotero-spec.md).

- **Source:** the 146 screens in `docs/screens`. For looks, the screen wins over this guide. For accessibility, the React part wins over the screen, because parts are tested and screens are drawings.
- **Design reference** from 22 December 2026, with Zotero added on 23 December.
- **Base:** [Writer's design system](https://github.com/DopaMindLabs/writer/blob/develop/docs/design-system.md). This guide covers what the PDF app adds or narrows down.

## 1. The idea

The page being read is the main thing on screen. The app around it is black, white and grey, and steps back.

1. **One job at a time.** One panel open. Tools stand on their own strip and never cover the text.
2. **One thin line.** Never two lines side by side, never a box inside a box.
3. **Black means chosen.** Grey means not chosen.
4. **Colour means something.** Highlights are the only colours the app adds, and each one has a name. Pages and covers keep their own.
5. **Same thing, same place.** The top bar keeps its order on every device.
6. **No notes on the screen.** No hints, no counters, no "Highlights: on". If a button needs a sentence to explain it, change the button.

## 2. Colour

### The app

| Use | HTML | React | Light | Dark |
| --- | --- | --- | --- | --- |
| Page, bars, panels | `--paper` | `bg-paper` | `#ffffff` | `#111111` |
| Side lists | `--paper-2` | `bg-paper-2` | `#fafafa` | `#1a1a1a` |
| Behind the PDF | `--desk` | `bg-desk` | `#f4f4f4` | `#0a0a0a` |
| Chosen row in a list | `--rule-s` | `bg-row-current` | `#f0f0f0` | `#1f1f1f` |
| Lines | `--rule` | `border-rule` | `#e5e5e5` | `#2c2c2c` |
| Icons, captions | `--ink-3` | `text-ink-3` | `#737373` | `#8a8a8a` |
| Body text | `--ink-2` | `text-ink-2` | `#404040` | `#c8c8c8` |
| Main text, chosen button | `--ink` | `text-ink` | `#111111` | `#f5f5f5` |

- Writer UI supplies the base colours and four themes. `src/ui/tokens.scss` adds the desk, page colours and PDF overrides. Keep Tailwind mappings in `src/ui/tokens.css` and colours out of components.
- `--ink-3` on `--desk` (4.3 to 1) and on `--rule-s` (4.2 to 1) falls short of the 4.5 to 1 that small text needs. Use `--ink-2` there. In the dark theme it reaches 4.5 to 1 on all of them.
- No brown. Cream exists only as a page colour people choose for reading.

### Highlights

| Name people see | Token | Colour, light and dark | Edge line |
| --- | --- | --- | --- |
| Key idea | `hl-yellow` | `#fff3a8` | `#f4b41a` |
| Method | `hl-blue` | `#cfe3fa` | `#7db8f5` |
| Evidence | `hl-green` | `#d6ebcf` | `#8fd07a` |
| Question | `hl-pink` | `#ffd6e0` | `#ff8fab` |
| To cite | `hl-ash` | `#e0cff0` | `#c29fe6` |

- People can rename, reorder and remove colours. Always give the name with the colour: in a label where there is room, otherwise in a tooltip and read out.
- The edge line marks a row in a list of highlights, and the small marks at the window's edge.
- Words on a highlight are `#111111` on every page, dark pages included. That gives at least 12 to 1.
- Colour squares (`--swatch-*`) look the same in every theme, so a colour is always recognisable.
- Highlights that came from Zotero in red, orange or grey keep that colour, in a pale shade. The [Zotero spec](./zotero-spec.md) has the full list.

### Status

The Zotero screens use these status colours. Writer UI provides the shared status tokens.

| Use | Token | Light | Dark |
| --- | --- | --- | --- |
| Done, icon | `success-base` | `#1b9a52` | `#1b9a52` |
| Done, words | `success` | `#17695a` | `#f5f5f5` |
| Needs attention, icon | `warning-base` | `#e65c00` | `#f4b41a` |
| Needs attention, words | `warning` | `#111111` | `#f5f5f5` |
| Failed, icon | `danger-base` | `#e11d2e` | `#e11d2e` |
| Failed, words | `danger` | `#a60321` | `#f5f5f5` |

- Status colours sit on the small icon and its words, never on a bar, a box or a page.
- Use `StatusGlyph` from Writer UI. It holds the icon and its words, and has the high-contrast colours.
- Words beside an orange icon stay in `--ink`, because orange is too light for small text.
- Waiting, offline and read only are grey. They aren't faults.

### The page being read

| Choice | Paper | Small text |
| --- | --- | --- |
| White | `#ffffff` | `#737373` |
| Cream | `#fbf6ea` | `#6b6558` |
| Grey | `#ececec` | `#5f5f5f` |
| Dark | `#1a1a1a` | `#8a8a8a` |

The page colour and the app's theme are two separate choices. A dark app can hold a white page.

Highlights lie on the page colour and under the PDF's own words, so each keeps its colour from the table above on every page.

## 3. Type

| Use | Text style | Font | Computer | Tablet | Phone |
| --- | --- | --- | --- | --- | --- |
| Empty screen title | `title-empty` | Source Serif 4 | 26 / 34 | 26 / 34 | 22 / 30 |
| Page title, the word PDF, Continue reading title | `title-page` | Source Serif 4 | 24 / 30 | 24 / 30 | 18 or 20 |
| Title of a full window, such as Focus end | `title-dialog` | Source Serif 4 | 22 / 28 | 22 / 28 | 20 |
| Title in a short message | `title-message` | Source Serif 4 | 18 / 24 | 18 / 24 | 18 / 24 |
| Window or sheet title | `title-window` | Source Serif 4 | 17 / 24 | 17 / 24 | 18 |
| Title of the open PDF, title under a cover | `title-pdf` | Source Serif 4 | 15 / 20 | 17 or 15 | 17 or 15 |
| Words from a PDF | `quote` | Source Serif 4 | 14 / 20 | 14 / 20 | 14 / 20 |
| Setting names, fields | `text-field` | Geist | 14 / 20 | 14 / 20 | 14 or 15 |
| Notes | `text-field` with `leading-6` | Geist | 14 / 24 | 14 / 24 | 14 / 24 |
| Body, buttons, menu rows | `text-control` | Geist | 13 / 18 | 13 / 18 | 15 |
| Captions, chips, numbers | `text-caption` | Geist | 12 / 16 | 12 / 16 | 12 / 16 |

- Sizes are in px. A second number is the line height.
- `text-` styles come from Writer UI, which also sets Geist for the whole page. `title-` styles and `quote` are in `src/ui/type.css`. Use the style, never a loose size or font in a part.
- Parts in `src/zotero-ui` also run inside Writer, so they use Writer UI's own titles: `text-heading` and `text-card-title`.
- Words from a PDF are set in Source Serif 4. Words from the app or the reader, notes included, are set in Geist. That is how people tell the author from themselves.
- Two weights only, the same as every app. 400: all titles, text, captions, and any row, tab or tile that isn't chosen. 500: buttons, the chosen row, tab or tile, and names of fields and settings.
- Don't use 300, 600 or 700 in the app itself. To make something stand out, make it larger, set it in the serif, or make the text around it greyer.
- App text is never smaller than 12 px.
- Text fields on a phone need at least 16 px, or an iPhone zooms in when one is tapped. The screens show 14 or 15, so change this when building.
- Sentence case everywhere: "Recently removed", not "Recently Removed" or "RECENTLY REMOVED".
- The handwriting on the [tablet screen](./screens/tablet-reading-with-the-pen.html) uses the font Caveat as a stand-in for real pen marks. The app doesn't need that font.

## 4. Sizes and space

| Thing | Computer | Tablet | Phone |
| --- | --- | --- | --- |
| Icon button | 28 × 28 | 44 × 44 | 44 × 44 |
| Icon | 16 | 20 | 20 |
| Button | 32 high | 44 high | 44 high |
| Chip | 28 high | 44 high | 44 high |
| Row in a menu | 32 high | 44 high. **Proposed** | 48 high |
| Row in the side list | 30 high | 44 high | Not shown |
| Top bar | 44 high | 52 high | 52 high |
| Marking tools | 38 high, at the bottom | 54 wide, a column on the left | Not shown |
| Page and zoom | 38 high, bottom right | 54 high, bottom right | In the bottom bar |
| Library side list | 224 wide | 232 wide | Not shown |
| Contents, Find | 288 wide, on the left | 320 wide, on the left | Sheet, 620 high |
| Highlights and notes | 328 wide, on the right | 360 wide, on the right | Sheet, 660 high |
| Reading look | 328 wide | 328 wide. **Proposed** | Sheet, 470 high |
| Cover with its title | About 169 wide, six in a row | About 162 wide, five in a row | 110 wide, three in a row |

- Windows on a computer: Add PDF 720 wide, Export 800, Cite 560, Focus 520, a short message 400.
- Space goes in steps of 4: 4, 8, 12, 16, 24.
- Corners are square. Only switches are round, and the top of a phone sheet has a 16 px corner.
- Lines are 1 px in `--rule`. Bars have a line and no shadow. Panels that float, menus and windows have the same line and no shadow.
- A PDF page has a 1 px line around it and no shadow.

## 5. Icons

Import icons such as `BookmarkIcon` from `@dopamindlabs/writer-ui` and pass them to `IconButton`, or to `Icon` for a symbol on its own. The table gives the [Lucide](https://lucide.dev/icons) name of each drawing. PDF uses a stroke width of 1.5 px.

| Where | Icons |
| --- | --- |
| Marking tools | Select text `text-cursor`, Highlight `highlighter`, Underline `underline`, Strike through `strikethrough`, Add note `message-square-plus`, Box a figure `square-dashed`, Pen `pen-line`, Eraser `eraser`, Undo `undo-2`, Redo `redo-2` |
| Top bar | Library `chevron-left`, Contents and pages `panel-left`, Find `search`, Bookmark `bookmark`, Highlights and notes `panel-right`, Reading look `a-large-small`, Full screen `expand`, Leave full screen `shrink`, Export `share`, More `ellipsis` |
| Page and zoom | Previous `chevron-up`, Next `chevron-down`, Zoom out `minus`, Zoom in `plus`, Fit width `move-horizontal`, Back to page `corner-up-left` |
| Chosen text | Copy `copy`, Copy with citation `quote` |
| Library | All PDFs `library`, Reading `book-open`, To read `book`, Finished `book-check`, Collection `folder`, New collection `folder-plus`, Tag `tag`, Sort `arrow-up-down`, Show as a list `list`, Select several `circle-check`, Select all `list-checks`, Recently removed `trash` |
| Search | Everything `search`, Titles `library`, Inside PDFs `text-search`, Highlights `highlighter`, Notes `message-square`, Save this search `bookmark-plus` |
| More menu | Edit details `pencil`, Cite `quote`, Print `printer`, Turn page `rotate-cw`, Focus `focus`, Open beside another PDF `columns-2`, Settings `settings`, Remove `trash` |
| Settings | Appearance `sun-moon`, Pen and touch `pen-line`, Buttons `panel-bottom`, Shortcuts `keyboard`, Move `grip-vertical`, Take off `minus` |
| Zotero | Zotero `square-library`, Keep local and Zotero Desktop `monitor`, Get the latest `refresh-cw`, Paste the code `clipboard-paste`, Show in Zotero `external-link`, PDF file `file-text` |
| Status | Done `check`, Waiting `clock`, Sending `cloud-upload`, Offline `cloud-off`, Read only `lock`, Needs attention `triangle-exclamation-point`, Failed `circle-exclamation-point`, Still to do `circle` |
| Elsewhere | Continue reading `arrow-right`, Chosen `check`, Show password `eye`, Save picture `download`, Swap sides `arrow-left-right`, Take a break `coffee`, Next page of settings on a phone `chevron-right` |

- `highlighter` is the tool and the pile of highlights in the library. `panel-right` opens the list beside a PDF.
- `trash` removes or deletes. `x` only closes or clears.
- Give a new action a new icon. Don't borrow one from this table.
- Common tools are icons only, each with a name for screen readers and a tooltip.
- Actions that end something keep their words: Add and read, Save, Done, Cancel, Undo.
- The browser and desktop launchers use Writer UI’s page mark.

## 6. States

| State | Look |
| --- | --- |
| Normal | Grey icon, no box |
| Pointer over | Icon turns black |
| Chosen tool, or an icon button that is on | Black icon, no fill. In high contrast: black fill, white icon, as every icon is black there |
| Chosen chip, tick box | Black fill, white text or tick |
| Main button | Black fill, white words |
| Button with an icon and words | White fill, 1 px outline in `--ink` |
| Button with words only | Outlined in `--ink` or underlined, never both |
| Switch, on | Black fill, white knob |
| Switch, off | `--rule` fill, white knob, no outline |
| Current row in the side list | White fill, main text at weight 500, a 1 px black line at the left |
| Current row in a panel | `--rule-s` fill and the same black line |
| Chosen cover | 1 px black outline and a black tick box |
| Current page picture | 1 px black outline |
| Chosen text | Grey `#d2d2d2` behind the words, until a colour is picked |
| Search match on a page | Yellow. The current match is black with white text |
| Keyboard focus | 2 px outline in `--ink`, 2 px away from the edge |
| Notice | The Toast from the Design System page, which looks like its inline banner: 320 px wide, tinted background and 3 px on the left in the status colour, with no other border and no shadow. Icon, title, words, then one underlined action under the words. Close at the top right. Always 16 px from the right and 60 px from the top. On a phone it goes above the bottom bar, 12 px from each side. Blue `info` for Undo and tips, green `success` for finished work that can be opened. Deleting for good never uses it: that asks first in a window, because it can’t be undone |
| Can't be used | Lighter, and its name still reads out |
| Busy | The button keeps its size. Its words change, such as Adding… |
| Failed | A short message beside the thing that failed, with a way on |
| Where a change goes | One line under the title: a 14 px icon and 12 px words, weight 500. See [Reading a Zotero paper](./screens/reading-a-zotero-paper.html) |
| Sending or getting | A 3 px line in `--ink` on `--rule`, with the amount in words |
| Different words in two versions | A 1 px line under them. See [Two versions](./screens/two-versions-choose-one.html) |

An empty screen has a drawing of loose covers, one short line and at most two buttons. The filled button is the most likely next step. See [First open](./screens/first-open.html) and [Empty collection](./screens/empty-collection.html).

## 7. Devices

| | Computer | Tablet | Phone |
| --- | --- | --- | --- |
| Example | [Reading](./screens/reading.html) | [With the pen](./screens/tablet-reading-with-the-pen.html) | [Reading](./screens/phone-reading.html) |
| Marking tools | One bar at the bottom | One column on the left | Appear when text is chosen |
| Chosen text | Small bar just above the words | The same, larger | Two rows at the bottom, colours with names |
| Panels | Beside the page, or under their button | Beside the page | Rise from the bottom as a sheet |
| Zoom | Buttons and wheel | Two fingers | Two fingers |
| Settings | Side list, choices, sometimes a preview | Side list and choices | A list, then one page for each group |

- On tablets, the most used controls sit under one hand and never move from screen to screen.
- A left-handed choice puts the tools and the panels on the other side. The top bar stays. **Proposed**, as no screen shows it.
- Keep phone controls clear of the notch and the home bar.
- Dark has the same layout. See [Full screen, dark](./screens/full-screen-dark.html). So have the high-contrast themes. See [Highlights and notes](./screens/highlights-and-notes-high-contrast-light.html) and [Choose from Zotero](./screens/choose-from-zotero-high-contrast-dark.html).

## 8. Movement

- Panels fade in within 150 ms. Sheets slide up within 200 ms. **Proposed**, as screens can't show it.
- A page never moves by itself, except to go where someone asked.
- Fading the rest of the page for Focus takes 200 ms. **Proposed.**
- With Less movement on, or when the device asks for it, show things at once.

## 9. Words

- British English, short, no jargon. A button says what happens: Add and read, Put back, Copy reference.
- Use these names everywhere:

| Say | Not |
| --- | --- |
| PDF | Document, file, item |
| Library | Shelf, home, dashboard |
| Collection | Folder, notebook |
| Contents | Outline, table of contents |
| Reading look | View options, display settings |
| Box a figure | Area highlight, snapshot |
| Edit details | Edit metadata |
| Remove, then Put back | Trash, restore |
| Delete for good | Permanently delete, purge |
| Text only | Reflow, reader mode |
| Settings | Preferences, options |
| Paper, for something in Zotero | Item, entry, record |
| Edit reference, for a Zotero paper | Edit metadata, edit item |
| Comment in Zotero, Zotero note, Private note | Note, for all three |
| Waiting for Zotero | Queue, pending, out of sync |
| Needs a choice | Conflict, merge |
| Remove from this library, then Link again | Unlink, detach |

- "Remove" can always be undone. "Delete" can't. Never swap them.
- Errors say what happened and what to do: "This file is damaged. Downloading it again usually fixes this."
- When something is about to be deleted, name what goes and what stays: "Its 14 highlights go too. Your original file stays where it is."

## 10. Access

The aim is **WCAG** (Web Content Accessibility Guidelines) 2.2, level AA.

- Text has a contrast of at least 4.5 to 1. Edges that show where a control is have 3 to 1. The page colours and highlights above meet this with the page's own ink.
- Touch targets are 44 px. With a mouse, 28 px.
- Every control has a name. Toggles say whether they are pressed.
- Tab follows the order on screen. Arrow keys move inside a group such as the marking tools.
- Escape closes the top panel. Focus goes back to the button that opened it.
- Colour is never the only sign. A highlight says its colour's name when read out.
- Every drag has another way: arrow keys, or Move up and Move down.
- Text faded for Focus is still there for screen readers.
- Single-key shortcuts can be changed, and do nothing while someone is typing.

## 11. From HTML to React

Each file in `docs/screens` is one screen. They share `screens.css`. The React parts are in `src/ui`, `src/shelf`, `src/reading`, `src/settings` and `src/zotero-ui`.

| In the HTML | React part |
| --- | --- |
| `.tk`, `.tk.dark` | A wrapper with `data-theme` |
| `.g`, chosen `.g.on` | `IconButton`, with `size="touch"` where the HTML has `.lg` |
| `.pri`, `.sec` | `Button` |
| `.chip` in a group | `ChipGroup`, or `ColourSelect` for highlight colours |
| `.bar` | `MarkingTools`, `SelectionTools`, `PageControls` |
| `.pop` as a menu | `MenuList` |
| `.pop` as a short message | `MessageCard` |
| `aside` | `SidePanel` |
| Colour squares | `Swatch` |
| `role="switch"` | `SwitchRow` |
| `role="slider"` | `TaperSlider` |
| `.ttl`, `.t`, `.cap` | Text styles in section 3 |
| `.pg` | A stand-in for the real page. Use `PdfViewer` |

1. Open the screen in Storybook, under Screens. The Controls panel names its HTML file.
2. Look for the part under Library, Reading, Settings, Parts or Shared with Writer. If it is there, use it. The functional spec lists what is missing.
3. If it isn't there, build it from tokens and existing parts, and add a story.
4. Leave the inline styles and fixed positions in the HTML behind.
