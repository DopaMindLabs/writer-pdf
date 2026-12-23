# Functional spec

What the standalone PDF app does, screen by screen. Use it next to the [design guide](./design-guide.md) and the screens in `docs/screens`. Everything about Zotero is in the [Zotero spec](./zotero-spec.md).

- **Covers:** the PDF app on its own, on computers, tablets and phones.
- **Leaves out:** the PDF viewer inside Writer. It shares the package in this repository but has its own library and controls.
- **Design reference** from 22 December 2026, with Zotero added on 23 December. Use these screens for visual guidance. See the [Zotero functional spec](./zotero-functional-spec.md) for the shared Writer and Writer PDF flows.
- **Screen names** are links. In Storybook they open the screen. On GitHub they open its HTML.
- **Proposed** marks anything the screens don't settle. Change or strike it before building.

## 1. What the PDF app is

A place to read papers and books, mark what matters, and take those marks into your writing. It suits studying: one question at a time, colours that mean something, and a citation ready with every quote. Everything stays on the device, unless someone chooses to connect Zotero.

**In the first version:** all of section 6, once section 2 is settled.

**Not in the first version**

- Any **AI** (artificial intelligence) or handwriting recognition. Pen marks stay as drawn and can't be searched.
- Turning the pictures in a scan into words. A scan can be boxed, noted and drawn on.
- Accounts, syncing between devices, and sharing a library. Zotero is the one exception, and it is off until someone connects it.
- Changing the PDF itself: filling forms, signing, moving or deleting pages.

## 2. Open decisions

These change what gets built. Each has a proposal, so work can start.

| # | Question | Proposal |
| --- | --- | --- |
| 1 | How phones and tablets get the app. This repository builds a web page and desktop apps only | Tauri on mobile, as planned for Writer. Settle it before any phone work |
| 2 | Fill in details when a PDF is added. A look-up on the internet would tell a stranger what someone reads, and the desktop app's security settings block it | Use only what is inside the PDF. No look-up |
| 3 | A citation needs more than the title, authors and year that Add PDF asks for, such as publisher, journal, volume, pages and **DOI** (Digital Object Identifier) | Keep Add PDF short. Put the rest in Edit details, which still needs drawing |
| 4 | No screen lets people change Reading, To read and Finished after adding | Add the three choices to Edit details, and to the menu for one PDF |
| 5 | Backup to a chosen folder, every day. A web page can't do that by itself, and the desktop app has no permission to write files yet | Desktop: ask for that one folder. Web: only Back up now, which downloads a file |
| 6 | Mute notifications in Focus. An app can't silence other apps | Drop the switch, as proposed for Paper |
| 7 | Export to LIpsum Writer as a new document. There is no link between the two apps | Save a file Writer can open. Agree its format with Writer first |
| 8 | PDF with marks. Marks must be written into a copy so that other apps show them | Try the save function in PDF.js first, with highlights, notes and pen marks. Ship only what opens correctly elsewhere |
| 9 | Highlights that run over two pages. Today such a choice of text is ignored | Save one part for each page and treat them as one highlight |
| 10 | Text only on two-column papers. A PDF often stores its words in a muddled order | Rebuild the order from where words sit. If the result is poor, offer Whole page |
| 11 | PDFs people already have in today's app | Bring them over with their yellow highlights as Key idea. This is support for an old format, so it needs a clear yes |
| 12 | The name. The library says PDF, the app says Writer PDF | Keep PDF as the heading, and the full name for the app itself |

### Needs drawing first

Named on a screen, but with no screen of its own:

- Edit details, Tags, and Move to a collection.
- The menus behind Sort, and the library shown as a list.
- Renaming and deleting a collection or a tag.
- The Bookmarks tab, and Pages as a choice in Focus.
- Phone: search results, collections and tags, export, cite, focus start and end, and the settings Focus, Citations, Appearance, Pen and touch, and Library and backup.
- Tablet: search results, export, cite and focus start. Until then, use the computer's window with 44 px controls.
- Saved searches, and what the app shows while it is busy or when a save fails.

## 3. What exists today

| Part | State |
| --- | --- |
| Today's app, `src/App.tsx` | Adds one PDF at a time from a button or by dropping it. Lists PDFs by file name, opens one page at a time, zooms from 50% to 250%, saves yellow highlights, lists and removes them, removes a PDF after asking. Files up to 100 MB, no passwords |
| Viewer package, `src/viewer` | Scrolling or one page at a time, any zoom, words that can be chosen. Two pages at once is missing |
| Marks package, `src/pdf-annotator` | Reads the chosen words and their place on one page. Draws highlight, underline and strike through in every colour. No boxes, no pen |
| PDF.js, already installed | Contents, words on each page, page labels, details stored in the file, password prompts, and saving marks into a copy. None of these is used yet |
| Storage, `src/library.ts` | One store in the browser: each PDF, its name, page count and highlights |
| React parts | 50 parts under Library, Reading, Settings, Parts and Shared with Writer, on the branch `feat/storybook-pdf-design`. They hold no saved data |
| First working app | On the branch `feat/zotero-integration`, not merged. Joins the parts to a library, reader, search, citing, export and Zotero. Look there before building anything. The "Code" lines in section 6 describe `develop`, not that branch |
| Screens, `docs/screens` | All 146 screens as HTML |

**Before joining the parts to the app:** `src/style.css` styles every button, header and footer in the app, so it would change the new parts too. Remove it with the old screens.

### Drawn, but no React part yet

- Everything for Zotero.
- Everything made only for phones: sheets, the bottom bar, the settings list.
- Export and Cite windows, and Add PDF for a single file.
- Page pictures, the Bookmarks tab, and two PDFs side by side.
- Search results for the whole library.
- The box around a figure, pen marks, and the marks at the window's edge.
- Dragging rows with a mouse or finger. Arrow keys work.

## 4. What the app keeps

One store on the device. Nothing leaves it unless the person exports, backs up or connects Zotero.

| Thing | Holds | Rules |
| --- | --- | --- |
| PDF | The file, title, authors, year, citation details, page count, date added, date last opened | The file is a copy and never changes. The title starts as the one stored in the file, or else the file name |
| Place | Page, position on it, zoom, turn | Kept for each PDF. Opening goes back to it |
| Status | Reading, To read or Finished | Always exactly one |
| Collection, tag | Name | A PDF is in one collection at most and has any number of tags. Names are unique, ignoring capitals. Deleting one never deletes a PDF |
| Highlight | Kind, colour, page, rectangles, the words, note, tags, date | Kind is highlight, underline or strike through. Rectangles are fractions of the page, so they fit any zoom. **Proposed:** also where the words start and end in the page's text, so Text only can show them |
| Box | Page, rectangle, colour, note | Its picture is made from the page when needed |
| Pen mark | Page, points, pressure, colour, width | Kept exactly as drawn |
| Bookmark | Page | One for each page |
| Page words | The words of each page and where they sit | Made once, when a PDF is added. Used for search, Find and Text only |
| Colour | Name, order | Up to five. A highlight points to the colour, so renaming changes every list |
| Focus session | Question, answer, where to start next time, date | Belongs to one PDF |
| Removed | Date removed | The PDF keeps everything else, so putting it back loses nothing |
| Settings | Everything in 6.21 | Apply at once, no Save button |

**Limits:** 100 MB for one PDF, as today. **Proposed:** ask the browser to keep the store, because browsers may clear a site's data when space runs low. If they refuse, suggest a backup.

## 5. Rules for the whole app

**Saving**

- Everything saves by itself. **Proposed:** marks at once, notes within one second of the last key, the place when reading pauses and when the app goes to the background.
- The screen says nothing while saving works. If a save fails, keep the mark or note on screen, say so beside it, and offer Try again.
- An older save that finishes late must not replace a newer one.

**Undo**

- One highlight, note, box, pen stroke, eraser stroke or change of colour is one step.
- Undo covers marks in the open PDF. The page, zoom and panels are left alone.
- History lasts until the PDF is closed.
- Removing a PDF has its own Undo (6.5).

**Panels**

- One panel is open at a time. Opening another closes the first.
- Escape closes the top panel, menu or window. A tap outside closes menus and sheets. Focus goes back to the button that opened it.
- Side panels move the page over and never cover it.

**When something can't be done**

- Say what happened and what to do next, in one or two sentences, beside the thing that failed.
- Removing a PDF never asks. Deleting for good always asks, and names what goes and what stays.

**Safety**

- Treat every PDF and file name as untrusted. Don't run scripts from a PDF. Show names and titles as plain text.
- **Proposed:** a link in a PDF that leads to a website shows its address and asks before opening.
- A password is used once to open the file and is never saved. **Proposed:** ask again each time the PDF is opened.

**Access**

- Meet **WCAG** (Web Content Accessibility Guidelines) 2.2, level AA. The [design guide](./design-guide.md) has the numbers.
- Everything except drawing works from the keyboard, including choosing words and marking them.

## 6. Features

Each part lists the screens, what it does, and what the code already offers.

### 6.1 Library

Screens: [Library](./screens/library.html), [Tablet](./screens/tablet-library.html), [Phone](./screens/phone-library.html), [Phone menu](./screens/phone-library-menu.html)

- Shows every PDF as its first page, with the title and one line: Page 12 of 55, 14 pages if not started, or Finished. A black line under the cover shows how far the reading has got.
- Continue reading opens the last PDF at the place it was left, and quotes the first words there. It goes away when nothing is being read.
- The side list has All PDFs, Highlights, Reading, To read, Finished, Collections and Tags, each with a count. Recently removed appears only when it holds something, and Zotero only when it is connected.
- Opening a PDF that is To read moves it to Reading. **Proposed.** Only the person marks a PDF as Finished.
- Sort: **proposed** as last opened, title, author, year and date added. Show as a list swaps covers for rows and is remembered.
- A phone has no side list. The folder button opens collections and tags, and More has Sort, Show as a list, Select several, Recently removed and Settings.

Code: the list of PDFs exists. Covers can be drawn by PDF.js when a PDF is added, then kept.

### 6.2 Empty screens

Screens: [First open](./screens/first-open.html), [Tablet](./screens/tablet-no-pdfs.html), [Phone](./screens/phone-no-pdfs.html), [Every PDF removed](./screens/every-pdf-removed.html), [Empty collection](./screens/empty-collection.html)

- First open asks "What are you reading first?" and offers Choose a PDF or Choose a folder. A phone offers Add PDF.
- When every PDF has been removed, the screen says "Your library is empty", with Add PDF and See recently removed. Once Recently removed is empty too, it shows First open.
- An empty collection offers Choose from library and Add PDF. A PDF added there goes into that collection.
- Choose a folder adds every PDF in it, folders inside included, through Add several (6.3).

Code: a folder can be chosen in browsers and on desktop, not on phones.

### 6.3 Adding PDFs

Screens: [Add a PDF](./screens/add-a-pdf.html), [Add several](./screens/add-several-pdfs.html), [Drop to add](./screens/drop-pdfs-to-add.html), [When a PDF won't open](./screens/when-a-pdf-wont-open.html), [Phone](./screens/phone-add-a-pdf.html)

- Add PDF opens the device's file picker. One file leads to Add a PDF, more than one to Add several.
- Files can be dropped anywhere on the library. While they are held over it, the screen says how many: "Drop to add 5 PDFs". Other kinds of file are not counted.
- Add a PDF shows the first page with title, authors, year, collection, tags and status. All can be left as they are. Add and close goes back to the library, Add and read opens the PDF.
- Add several lists every file. One collection and one status go to all of them. The button counts only those that are ready: "Add 3 PDFs". A file can be left out.
- A file dropped while a PDF is open is added to the library and doesn't close what is being read. **Proposed.**

| Problem | What happens |
| --- | --- |
| Needs a password | Asks for it. In Add several, that row waits until it is entered |
| Already in the library | Says where it is and how many highlights it has. Open mine, or Add a second copy |
| Damaged | Says so and suggests downloading it again. Choose another |
| Over 100 MB | Says its size and the limit. Choose another |
| Not a PDF | **Proposed:** the same kind of message, naming the file |
| No space left | **Proposed:** says how much is needed, with a way to Recently removed |

- "Already in the library" compares the files themselves, not their names. **Proposed.**

Code: the check that a file is a PDF, the page count and the size limit exist. Titles and authors come from PDF.js.

### 6.4 One PDF's menu

Screens: [One PDF's menu](./screens/one-pdfs-menu.html), [Phone](./screens/phone-one-pdfs-menu.html), [More menu while reading](./screens/more-menu.html)

- In the library: Open, Edit details, Tags, Move to a collection, Export highlights and Remove. The menu opens from a button on the cover, a right click, or touch and hold.
- While reading, More has Edit details, Tags, Move to a collection, Cite, Print, Turn page, Focus, Open beside another PDF, Settings and Remove. Its search box finds any tool and says where it lives.
- Turn page turns every page a quarter to the right, and is remembered. The file doesn't change.
- Print prints the PDF. **Proposed:** a choice to include marks.
- Remove while reading goes back to the library and shows Undo there.

Code: none yet. A turned page also turns its marks, so test the two together.

### 6.5 Removing and putting back

Screens: [Removed, with undo](./screens/removed-with-undo.html), [Recently removed](./screens/recently-removed.html), [Delete for good](./screens/delete-for-good.html), [Phone, removed](./screens/phone-removed-with-undo.html), [Phone, recently removed](./screens/phone-recently-removed.html)

- Remove takes the PDF away at once, with no question. A bar at the bottom says what went and offers Undo. **Proposed:** it stays for 10 seconds, and waits while it is pointed at or has keyboard focus.
- A removed PDF sits in Recently removed with all its highlights for 30 days. Settings can make that 7 or 90. Each row shows the days left.
- Put back returns it to its collection, tags and status. Put all back does the same for everything.
- Delete, Delete all, and running out of days are for good. The first two ask, name what goes, and offer Export highlights.
- Removed PDFs don't count in the side list and don't show in search.
- The original file on the device is never touched.

Code: today's app removes at once and for good, after asking. Replace that.

### 6.6 Selecting several

Screens: [Select several](./screens/select-several.html), [Tablet](./screens/tablet-select-several.html), [Phone](./screens/phone-select-several.html)

- Select several turns covers into choices with a tick box. The heading becomes "2 selected".
- The actions are Select all, Move to a collection, Tags, Export highlights and Remove. They are off when nothing is chosen.
- Continue reading fades and can't be pressed while choosing.
- Done or Escape ends it. Removing several gives one Undo for all of them.
- Touch and hold on a cover starts choosing on a tablet or phone. **Proposed**, but it clashes with touch and hold for the menu in 6.4. Pick one.

### 6.7 Searching every PDF

Screens: [Search](./screens/search-every-pdf.html), [Search finds nothing](./screens/search-finds-nothing.html)

- The box in the side list searches the whole library. ⌘K or Ctrl K goes to it. Results take the place of the covers.
- It looks in titles, words inside PDFs, highlights and notes. The side list shows how many of each, and choosing one shows only those.
- Results can be narrowed by highlight colour, collection and status.
- Results are grouped by PDF. Each shows its best three and how many there are, such as "3 of 9". A line gives the page and the words around the match, in the highlight's colour if it has one. Opening it goes to that page.
- Capitals and accents don't matter. A search for "attractor" also finds "attractors".
- Nothing found: say so, offer the nearest word that would find something, and Clear search.
- Save this search keeps the words and choices. **Proposed:** saved searches sit in the side list under Tags.
- Scans have no words, so only their titles and notes are searched.

Code: none yet. It needs the page words from section 4, read in the background so adding stays quick.

### 6.8 Reading

Screens: [Reading](./screens/reading.html), [Full screen, dark](./screens/full-screen-dark.html), [A scan](./screens/a-scan-no-text-to-choose.html), [Phone](./screens/phone-reading.html)

- Pages move by scrolling, one page or two pages (6.11). The page number follows. Pressing it lets people type a page. Use the page labels in the PDF when it has them, so page 12 is the printed page 12.
- Zoom goes from 50% to 250%, as today. Fit width makes the page as wide as the window. Pressing the number goes back to 100%. Two fingers zoom on touch. **Proposed:** raise the limit to 400% for small print.
- After a jump from Contents, Find, a highlight or a link, "Back to page 5" shows at the bottom left. It goes away once used, or after two more pages of reading. **Proposed.**
- Small coloured marks at the window's right edge show where highlights are in the whole PDF. Pressing one goes there. **Proposed.**
- Bookmark this page is a switch. The icon is filled when it is on.
- Full screen hides the top bar. Its own button or Escape brings it back.
- On a phone, a bar at the bottom has Contents, Reading look, the page number, Focus, and Highlights and notes.
- A scan has no words to choose. The text tools go away, a short message says why once for each PDF, and Box a figure takes their place.
- **Proposed:** keep drawing pages in step with scrolling on a mid-range tablet. Draw only the pages near the one on screen.

Code: scrolling, one page and zoom are ready. Page labels come from PDF.js.

### 6.9 Contents, pages and bookmarks

Screens: [Contents](./screens/contents.html), [Pages](./screens/pages.html), [Tablet](./screens/tablet-contents.html), [Phone](./screens/phone-contents-and-pages.html)

- One panel with three tabs. It opens on the tab used last.
- Contents shows the PDF's own list, with page numbers, and marks the section being read. If the PDF has none, the tab is off and the panel opens on Pages.
- Pages shows a small picture of each page with its highlights, and marks the current one.
- Bookmarks lists marked pages with the first words on each. **Proposed.**
- On a computer or tablet the panel stays open while reading. On a phone, choosing a page closes it.

Code: the contents list comes from PDF.js. Page pictures use the same drawing code as the pages.

### 6.10 Find in this PDF

Screens: [Find](./screens/find-in-this-pdf.html), [Phone](./screens/phone-find.html)

- ⌘F or Ctrl F opens a panel on the left. Results appear while typing, with the page and the words around each match.
- Every match on the page is yellow, and the current one is black. Next and Previous go round from the last to the first. Enter is Next, Shift and Enter is Previous.
- A phone shows matches on the page, with a bar for Next, Previous and the count. The list button opens all results.
- Closing Find clears the yellow, so it can't be mistaken for highlights.
- Nothing found: say so in the panel. In a scan, say the PDF has no words to search.

Code: none yet. It needs the page words from section 4.

### 6.11 Reading look

Screens: [Reading look](./screens/reading-look.html), [Phone](./screens/phone-reading-look.html), [Phone settings](./screens/phone-reading-settings.html)

- Page colour is White, Cream, Grey or Dark. **Proposed:** pictures and figures keep their own colours, and Dark turns only the paper and the words.
- Move through pages by Scrolling, One page or Two pages.
- Trim wide margins cuts empty edges, by the same amount on every page.
- Fade all but this paragraph dims the rest of the page. The paragraph in the middle of the window stays clear. Pressing another moves it. **Proposed.**
- Show highlights hides marks without deleting them.
- On a phone, Text only shows the words at a size that fits the screen, with the figures in place. Whole page shows the page as printed. Text size, font and line spacing belong to Text only.
- A phone starts with Text only when the PDF has words, and Whole page when it doesn't. **Proposed.**
- Changes here are for this PDF. Settings holds the choices new PDFs start with. **Proposed.**

Code: none yet. Text only is the largest single piece of work in this spec. See decision 10.

### 6.12 Highlighting

Screens: [Text chosen](./screens/text-chosen.html), [Tablet](./screens/tablet-text-chosen.html), [Phone](./screens/phone-text-chosen.html)

- Choosing words shows a small bar with the colours, Underline, Strike through, Add note, Copy and Copy with citation. It sits above the words, or below them near the top of the window.
- Picking a colour marks the words and closes the bar. The words stay in the highlight, so it can be found and exported.
- With the Highlight tool on, dragging over words marks them at once in the current colour. With Select text on, the bar comes first. A setting makes every choice of words a highlight.
- Pressing a highlight opens the same bar, with its colour chosen and Delete added. **Proposed.**
- New marks over old ones of the same kind and colour join up. Different colours can overlap. **Proposed.**
- Underline and Strike through use the current colour's darker edge shade, so they can be seen.
- Copy with citation adds quotation marks, the citation and the page, as set in 6.17.
- On a phone, the bar takes two rows at the bottom, and the colours show their names.

Code: choosing words, and drawing all three kinds in every colour, are ready. The app saves yellow highlights only. The package's own bar for Writer has fewer buttons, so use `SelectionTools` here.

### 6.13 Notes

Screens: [Add a note](./screens/add-a-note.html)

- A note belongs to a highlight or a box. Adding one to plain words highlights them first in the current colour.
- The note card has the colour, tags, Delete, the text, Cancel and Save. Escape cancels. ⌘ Enter or Ctrl Enter saves.
- **Proposed:** with the Add note tool on and no words chosen, pressing the page puts a small note mark there.
- Cancel after typing something new keeps the highlight and drops the words. If more than a few words would be lost, ask first. **Proposed.**
- Delete removes the highlight and its note together. Undo brings both back.
- Notes are plain text.

Code: `NoteCard` is ready. The highlight record in the package already has a place for a note.

### 6.14 Highlights and notes, listed

Screens: [Beside a PDF](./screens/highlights-and-notes.html), [Tablet](./screens/tablet-highlights-and-notes.html), [Phone](./screens/phone-highlights-and-notes.html), [From every PDF](./screens/highlights-from-every-pdf.html), [No highlights yet](./screens/no-highlights-yet.html)

- Beside a PDF, the list follows the order of the pages, grouped by page, with each note under its words. Chips show one colour at a time.
- Pressing a row goes to the highlight. The highlight on screen is marked in the list.
- Boxes show as small pictures and pages with pen marks as "Pen marks, page 12". **Proposed.**
- Sort: by page, by colour or newest first. **Proposed.**
- In the library, Highlights shows them from every PDF, grouped by PDF, with a count for each colour. Several can be chosen to export, tag or delete. **Proposed.**
- No highlights yet offers Continue reading.

Code: `HighlightList` is ready.

### 6.15 Boxing a figure

Screens: [Box a figure](./screens/box-a-figure.html), [A scan](./screens/a-scan-no-text-to-choose.html)

- Drag over a figure, table or part of a scan to put a box around it. Corners can be dragged. Arrow keys move the box, and Shift with arrows changes its size.
- Its bar has the colours, Add note, Copy picture, Save picture and Delete.
- Copy and Save give a clean picture without marks. **Proposed:** at 300 **dpi** (dots per inch), as **PNG** (Portable Network Graphics).
- A box stays on one page.

Code: none yet. PDF.js can draw any part of a page at any size.

### 6.16 Pen

Screens: [Tablet, with the pen](./screens/tablet-reading-with-the-pen.html)

- Draws freely on the page. Marks are kept exactly as drawn and move with the page.
- Ink is a dark shade of the current colour, so it can be read on white. **Proposed**, as the screen shows dark blue only.
- With Draw with the pen only on, fingers scroll and zoom. A resting palm must not leave marks.
- The eraser takes away whole strokes and leaves highlights alone. **Proposed.**
- Highlights can also be drawn over words with the pen. They snap to the words. **Proposed.**
- Pen marks can be hidden in Settings. In Text only they are hidden, because the words have moved.
- The pen and the box are not on phones.

Code: none yet. The drawing engine in DopaMindLabs/writer-paper already handles strokes, pressure and palms. Check whether it can be used here before writing another.

### 6.17 Citing

Screens: [Cite](./screens/cite.html), [Settings, citations](./screens/settings-citations.html)

- Styles are Harvard, **APA** (American Psychological Association), **MLA** (Modern Language Association) and Vancouver, plus BibTeX for reference managers.
- The window shows the citation for the text, with the page being read, and the entry for the reference list. Each has its own copy button, and Copy all takes both.
- Include the quote adds the chosen words. It is off when no words are chosen.
- Missing details are named, with Edit details beside them. Never guess or make up a detail.
- Vancouver uses numbers, so its text citation needs the person's own number. **Proposed:** copy "(1)" and let them change it.
- Settings hold the usual style, what is added when text is copied, and the file type for references: BibTeX or **RIS** (Research Information Systems).

Code: none yet. Harvard has many versions, so name the one used. Check the licence of any citation library before adding it. Test each style against its published examples.

### 6.18 Exporting

Screens: [Export](./screens/export.html)

| Type | Gives |
| --- | --- |
| LIpsum Writer | A new document in Writer. See decision 7 |
| Word | Highlights as a list, as `.docx` |
| Markdown | For notes apps, as `.md` |
| Plain text | Words only, as `.txt` |
| PDF with marks | A copy that shows the marks in any reader. See decision 8 |
| Clean PDF | The original file, without marks |

- The window shows the result before saving. Group by Colour uses the colour names as headings. Group by Page follows the PDF.
- Include my notes, Include boxed figures and Add the citation are switches. They don't apply to the two PDF types.
- Copy puts the list on the clipboard, and Save makes a file. Copy is off for the PDF types.
- Exporting from several PDFs gives one file with a heading for each PDF. **Proposed.**
- Quotes and notes must look different in every type, so nobody hands in an author's words as their own.
- If it fails, the window stays open, says so, and offers another try.

### 6.19 Two PDFs side by side

Screens: [Two PDFs](./screens/two-pdfs-side-by-side.html)

- Open beside another PDF asks which one, then shows both with their own page numbers. The divider can be dragged, or moved with arrow keys.
- One side is active: the last one used. The tools, Find, Contents and shortcuts work on that side, and its title is darker.
- Swap sides changes them over. Closing one side leaves the other at the same place.
- Computers only. A window narrower than 1,000 px shows the active side. **Proposed.**

### 6.20 Focus

Screens: [Start](./screens/focus-start.html), [Reading](./screens/focus-reading.html), [Done](./screens/focus-done.html), [Tablet](./screens/tablet-focus-on.html), [Phone](./screens/phone-focus-on.html)

- Asks for one thing to find out. Then what to read: This section, Pages or To the end. Then for how long: 15, 25 or 45 minutes, or No limit. All of it has a starting value, so Start is one press away.
- This section needs the PDF's contents list. Without one, Pages is chosen.
- While on, the question stays at the top and only the chosen tools stay on screen. A thin black line shows the time, with no numbers. The rest of the page fades, if that is on.
- The page can still be moved. Going past the chosen part shows its end and asks nothing. **Proposed.**
- When time is up, a card says "25 minutes done" and asks "What did you find out?" and "Start here next time". Both can be left empty. The buttons are 10 more min, Stop here and Take a break. A mark being made finishes first.
- With No limit, the card shows when the person leaves. **Proposed.**
- "Start here next time" shows on Continue reading, and at the top when the PDF is next opened. **Proposed:** once, until it is closed.
- The question and answer are listed with the highlights and can be exported. **Proposed.**
- Leaving early is one press. It asks nothing and counts nothing. No streaks, scores or totals.
- The clock keeps right if the device sleeps.

Code: the start window, the bar and the card are ready as parts.

### 6.21 Settings

Screens: [Reading](./screens/settings-reading.html), [Highlights](./screens/settings-highlights.html), [Focus](./screens/settings-focus.html), [Citations](./screens/settings-citations.html), [Appearance](./screens/settings-appearance.html), [Pen and touch](./screens/settings-pen-and-touch.html), [Buttons](./screens/settings-buttons.html), [Shortcuts](./screens/settings-shortcuts.html), [Library and backup](./screens/settings-library-and-backup.html), [Tablet](./screens/tablet-settings.html), [Phone](./screens/phone-settings.html), [Phone, reading](./screens/phone-reading-settings.html), [Phone, highlights](./screens/phone-highlight-settings.html)

| Page | Holds | Starts as |
| --- | --- | --- |
| Reading | Page colour, how pages move, zoom, trim margins, show highlights, where a PDF opens, show contents, and font, size and line spacing for Text only | Scrolling, Fit width, where I stopped. **Proposed:** White and Normal spacing, as the screens show one person's choices |
| Highlights | Names, order and number of colours, highlight as soon as text is chosen, marks at the page edge, pen marks | Five colours, marks at the edge on |
| Focus | The same choices as the start window, and what happens at the end | This section, 25 min, sound off |
| Citations | Style, what is added to copied text, file type for references, fill in details | Harvard, all on, BibTeX |
| Appearance | Four themes, match this device, size of menus and buttons, less movement, underline links, bolder outline, language | Normal size, the rest off. **Proposed:** match this device |
| Pen and touch | Pen only, pen button, double tap, touch and hold, two- and three-finger taps, tap at the page edge, hand | Pen only on, right hand |
| Buttons | Which tools and top buttons show, their order, and tools on the left, bottom or right | All but Underline and Eraser |
| Shortcuts | Every shortcut, each one changeable | The table below |
| Library and backup | Status for new PDFs, what happens after adding, how long removed PDFs are kept, space used, backup, start again | To read, stay here, 30 days, weekly |
| Zotero | The account, what the app may do, what waits, sync, disconnect. See the [Zotero spec](./zotero-spec.md) | Not connected |

- Changes apply at once. Where there is a preview, it shows the change straight away. Reset puts one page of settings back.
- Search settings finds a choice by its name and goes to it.
- Taking a colour off asks where its highlights should go when it has any. **Proposed.**
- More and Library can't be hidden, so nobody can lock themselves out of Settings.
- A phone leaves out Buttons and Shortcuts.
- A backup is one file with every PDF, mark and setting. Bringing one back adds to the library and never overwrites. **Proposed.**
- Delete every PDF and highlight asks first, names the numbers, and offers a backup.

**Shortcuts.** On Windows and Linux, use Ctrl for ⌘.

| Keys | Action | Keys | Action |
| --- | --- | --- | --- |
| ⌘K | Search every PDF | 1 to 5 | Highlight in that colour |
| ⌘F | Find in this PDF | U | Underline |
| → and ← | Next, previous page | N | Add note |
| ⌘G | Go to page | B | Box a figure |
| ⌘+ and ⌘− | Zoom in, zoom out | P | Pen |
| ⌘0 | Fit width | E | Eraser |
| C | Contents | ⌘Z | Undo |
| H | Highlights and notes | ⇧⌘Z | Redo |
| F | Focus | ⇧⌘F | Full screen |

Single letters and numbers do nothing while someone is typing. A clash names the action that already uses the keys. Some browsers keep ⌘G and others for themselves, so test each one in the web version.

Code: the first nine pages are ready as parts, Zotero isn't. None of the choices does anything yet.

## 7. Devices

| | Computer | Tablet | Phone |
| --- | --- | --- | --- |
| Screens drawn at | 1440 × 880 | 1194 × 834 | 390 × 844 |
| Marking tools | Bar at the bottom | One column on the side of the drawing hand | Appear when words are chosen |
| Panels | Beside the page | Beside the page | Sheets that rise from the bottom |
| Library | Side list and covers | Side list and covers | Covers, with lists behind a button |
| Targets | 28 px | 44 px | 44 px |
| Not there | Nothing | Full screen button, zoom buttons, side by side | Pen, box, side by side, Buttons, Shortcuts |

**Proposed:** pick the layout from the window's size and the kind of pointer, so a small window on a computer still works. Under 640 px wide use the phone layout. From 640 to 1200 px with touch use the tablet layout. An upright tablet hides the library's side list behind a button. It isn't drawn.

The desktop window can't be narrower than 640 px today.

## 8. Build order

**Proposed.** Each step is usable by itself.

1. **Keep and read.** Library, adding, empty screens, removing with undo, reading, contents (6.1 to 6.3, 6.5, 6.8, 6.9).
2. **Mark.** Highlights, notes, the list, undo (6.12 to 6.14).
3. **Take it into writing.** Copy with citation, cite, export as text, Markdown and Word (6.17, 6.18).
4. **Find things.** Page words, find, search, collections, tags, selecting several (6.4, 6.6, 6.7, 6.10).
5. **Read with less noise.** Reading look, focus, the settings they need (6.11, 6.20, 6.21).
6. **Figures and pen.** Box a figure, pen, PDF with marks (6.15, 6.16, 6.18).
7. **Phone and tablet.** Text only, sheets, the tablet column (6.11, section 7).
8. **The rest.** Side by side, buttons, shortcuts, backup (6.19, 6.21).
9. **Zotero.** Connect and read, then send marks, then add PDFs, then conflicts ([Zotero spec](./zotero-spec.md)). It needs steps 1 and 2.

## 9. When a feature is done

- It matches its screens on computer, tablet and phone, in light, dark and both high-contrast themes.
- It works with keyboard, mouse, touch and pen, wherever that makes sense.
- Its empty, busy and failed states exist and have stories.
- Closing and opening the app loses nothing.
- It has been tried with a long PDF (500 pages), a scan, a two-column paper, a PDF without contents and one with a password.
- `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:storybook` pass.
